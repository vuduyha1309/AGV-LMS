"use server"

import { UpdateLessonSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { AssignmentService } from "@/lib/hooks/services/assignment.service"
import { resolver } from "@blitzjs/rpc"
import { AuthorizationError } from "blitz"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(UpdateLessonSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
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
      select: {
        id: true,
        module: {
          select: { courseId: true },
        },
      },
    })

    assertResourceExists(existingLesson, AUTH_ERRORS.LESSON_NOT_FOUND)

    // Update lesson
    const lesson = await db.$transaction(async (tx) => {
      // If assignmentId is being updated, check for duplicates in the course
      if (updateData.assignmentId && existingLesson.module.courseId) {
        await AssignmentService.checkDuplicateAssignmentInCourse(
          existingLesson.module.courseId,
          updateData.assignmentId,
          lessonId // Exclude current lesson
        )
      }

      return tx.lesson.update({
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
    })

    return lesson
  }
)
