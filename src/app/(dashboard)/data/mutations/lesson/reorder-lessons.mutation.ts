"use server"

import { ReorderLessonsSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(ReorderLessonsSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { moduleId, lessonIds } = input

    // Verify module ownership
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

    // Batch update positions
    await db.$transaction(
      lessonIds.map((lessonId, index) =>
        db.lesson.update({
          where: { id: lessonId },
          data: { position: index },
        })
      )
    )

    // Return updated lessons
    const lessons = await db.lesson.findMany({
      where: { moduleId },
      orderBy: { position: "asc" },
      select: {
        id: true,
        title: true,
        type: true,
        position: true,
      },
    })

    return lessons
  }
)
