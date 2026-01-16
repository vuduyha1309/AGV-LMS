"use server"

import { UpdateModuleSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(UpdateModuleSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { moduleId, title } = input

    // Verify module ownership via course
    const existingModule = await db.module.findFirst({
      where: {
        id: moduleId,
        course: { teacherId },
      },
      select: { id: true },
    })

    if (!existingModule) {
      throw new Error("Không tìm thấy module hoặc bạn không có quyền chỉnh sửa")
    }

    // Update module
    const modulee = await db.module.update({
      where: { id: moduleId },
      data: { title },
      select: {
        id: true,
        title: true,
        position: true,
      },
    })

    return modulee
  }
)
