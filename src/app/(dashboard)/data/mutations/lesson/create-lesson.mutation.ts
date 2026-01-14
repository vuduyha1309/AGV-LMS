"use server"

import { CreateLessonSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

/**
 * Create a new lesson for a module (atomic operation).
 * Automatically calculates position based on existing lessons.
 */
export default resolver.pipe(
  resolver.zod(CreateLessonSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { moduleId, title, type } = input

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

    // Get max position of existing lessons
    const maxPositionResult = await db.lesson.aggregate({
      where: { moduleId },
      _max: { position: true },
    })

    const newPosition = (maxPositionResult._max.position ?? -1) + 1

    // Create lesson
    const lesson = await db.lesson.create({
      data: {
        title,
        type,
        moduleId,
        position: newPosition,
        isPublished: false,
      },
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
