"use server"

import { ReorderLessonsSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

/**
 * Reorder lessons within a module (drag-drop support).
 * Updates position based on the order of lessonIds array.
 */
export default resolver.pipe(
  resolver.zod(ReorderLessonsSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { moduleId, lessonIds } = input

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
