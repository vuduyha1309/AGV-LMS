"use server"

import { DeleteModuleSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(DeleteModuleSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { moduleId } = input

    // Verify module ownership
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

    // Delete module also deletes lessons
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
