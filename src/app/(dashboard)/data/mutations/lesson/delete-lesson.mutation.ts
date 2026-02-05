"use server"

import { DeleteLessonSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { EnrollmentService } from "@/lib/hooks/services/enrollment.service"
import { resolver } from "@blitzjs/rpc"
import { ClassType } from "@prisma/client"
import { AuthorizationError } from "blitz"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(DeleteLessonSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }

    const { lessonId } = input

    // Verify lesson ownership and existence
    const existingLesson = await db.lesson.findFirst({
      where: {
        id: lessonId,
        module: {
          course: { teacherId },
        },
      },
      select: {
        id: true,
        moduleId: true,
        position: true,
        title: true,
        type: true,
        module: { select: { courseId: true } },
      },
    })

    assertResourceExists(existingLesson, AUTH_ERRORS.LESSON_NOT_FOUND)

    let sessionType: ClassType = "LECTURE"
    if (existingLesson.type === "ASSIGNMENT") {
      sessionType = "PRACTICE"
    }

    await db.classSession.deleteMany({
      where: {
        moduleId: existingLesson.moduleId,
        title: existingLesson.title,
        type: sessionType,
      },
    })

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

    // Update course progress for all students
    await EnrollmentService.updateAllEnrollmentsProgress(existingLesson.module.courseId)

    return { success: true, deletedId: lessonId }
  }
)
