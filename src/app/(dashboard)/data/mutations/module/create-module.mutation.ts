"use server"

import { CreateModuleSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(CreateModuleSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { courseId, title } = input

    // Verify course ownership
    const course = await db.course.findUnique({
      where: { id: courseId, teacherId },
      select: { id: true },
    })

    if (!course) {
      throw new Error("Không tìm thấy khóa học hoặc bạn không có quyền chỉnh sửa")
    }

    // Get max position of existing modules
    const maxPositionResult = await db.module.aggregate({
      where: { courseId },
      _max: { position: true },
    })

    const newPosition = (maxPositionResult._max.position ?? -1) + 1

    // Create module
    const modulee = await db.module.create({
      data: {
        title,
        courseId,
        position: newPosition,
        isPublished: false,
      },
      select: {
        id: true,
        title: true,
        position: true,
        isPublished: true,
        lessons: {
          orderBy: { position: "asc" },
          select: {
            id: true,
            title: true,
            type: true,
            position: true,
            duration: true,
          },
        },
      },
    })

    return modulee
  }
)
