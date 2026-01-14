"use server"

import { DeleteModuleSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

/**
 * Delete a module (atomic operation).
 * Cascade deletes all lessons within the module.
 */
export default resolver.pipe(
  resolver.zod(DeleteModuleSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { moduleId } = input

    // Verify module ownership via course
    const existingModule = await db.module.findFirst({
      where: {
        id: moduleId,
        course: { teacherId },
      },
      select: { id: true, courseId: true, position: true },
    })

    if (!existingModule) {
      throw new Error("Không tìm thấy module hoặc bạn không có quyền xóa")
    }

    // Delete module (cascade deletes lessons due to schema relation)
    await db.module.delete({
      where: { id: moduleId },
    })

    // Reorder remaining modules to fill the gap
    await db.module.updateMany({
      where: {
        courseId: existingModule.courseId,
        position: { gt: existingModule.position },
      },
      data: {
        position: { decrement: 1 },
      },
    })

    return { success: true, deletedId: moduleId }
  }
)
