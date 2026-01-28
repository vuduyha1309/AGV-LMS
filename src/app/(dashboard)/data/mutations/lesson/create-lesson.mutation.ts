"use server"

import { CreateLessonSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { appendScheduleForNewLesson } from "@/lib/helpers/append-schedule.helper"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { AssignmentService } from "@/lib/hooks/services/assignment.service"
import { EnrollmentService } from "@/lib/hooks/services/enrollment.service"
import { resolver } from "@blitzjs/rpc"
import { AuthorizationError } from "blitz"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(CreateLessonSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }

    const { moduleId, ...lessonData } = input

    // Verify module ownership via course
    const existingModule = await db.module.findFirst({
      where: {
        id: moduleId,
        course: { teacherId },
      },
      select: { id: true, courseId: true },
    })

    assertResourceExists(existingModule, AUTH_ERRORS.MODULE_NOT_FOUND)

    // Get max position of existing lessons
    const maxPositionResult = await db.lesson.aggregate({
      where: { moduleId },
      _max: { position: true },
    })

    const newPosition = (maxPositionResult._max.position ?? -1) + 1

    // Create lesson
    const result = await db.$transaction(async (tx) => {
      // Logic checking duplication move to its own service
      if (lessonData.assignmentId) {
        await AssignmentService.checkDuplicateAssignmentInCourse(
          existingModule.courseId,
          lessonData.assignmentId
        )
      }

      const lesson = await tx.lesson.create({
        data: {
          ...lessonData,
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
    })
    try {
      await appendScheduleForNewLesson(result.id, moduleId, result.title, result.duration || 45)
    } catch (error) {
      console.error("⚠️ Lỗi tự động xếp lịch (Lesson created successfully though):", error)
    }

    // Update course progress for all students
    await EnrollmentService.updateAllEnrollmentsProgress(existingModule.courseId)

    return result
  }
)
