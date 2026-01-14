"use server"

import { DeleteLessonSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

/**
 * Delete a lesson (atomic operation).
 * Automatically reorders remaining lessons.
 */
export default resolver.pipe(
  resolver.zod(DeleteLessonSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { lessonId } = input

    // Verify lesson ownership via module -> course
    const existingLesson = await db.lesson.findFirst({
      where: {
        id: lessonId,
        module: {
          course: { teacherId },
        },
      },
      select: { id: true, moduleId: true, position: true },
    })

    if (!existingLesson) {
      throw new Error("Không tìm thấy bài học hoặc bạn không có quyền xóa")
    }

    // Delete lesson
    await db.lesson.delete({
      where: { id: lessonId },
    })

    // Reorder remaining lessons to fill the gap
    await db.lesson.updateMany({
      where: {
        moduleId: existingLesson.moduleId,
        position: { gt: existingLesson.position },
      },
      data: {
        position: { decrement: 1 },
      },
    })

    return { success: true, deletedId: lessonId }
  }
)
