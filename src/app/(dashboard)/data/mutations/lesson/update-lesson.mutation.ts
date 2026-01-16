"use server"

import { UpdateLessonSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(UpdateLessonSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { lessonId, ...updateData } = input

    // Verify lesson ownership
    const existingLesson = await db.lesson.findFirst({
      where: {
        id: lessonId,
        module: {
          course: { teacherId },
        },
      },
      select: { id: true },
    })

    if (!existingLesson) {
      throw new Error("Không tìm thấy bài học hoặc bạn không có quyền chỉnh sửa")
    }

    // Update lesson
    const lesson = await db.lesson.update({
      where: { id: lessonId },
      data: updateData,
      select: {
        id: true,
        title: true,
        type: true,
        position: true,
        duration: true,
        content: true,
        videoUrl: true,
        assignmentId: true,
        isPublished: true,
      },
    })

    return lesson
  }
)
