"use server"
import { CompleteLessonSchema } from "@/app/(dashboard)/data/schema/lesson-viewer.schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { EnrollmentService } from "@/lib/hooks/services/enrollment.service"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction } from "@prisma/client"
import { AuthorizationError, Ctx } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(CompleteLessonSchema),
  resolver.authorize(),
  async ({ lessonId }, ctx: Ctx) => {
    const userId = ctx.session.userId

    if (!userId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }

    // Get lesson with course info
    const lesson = await db.lesson.findUnique({
      where: { id: lessonId },
      select: {
        title: true,
        module: {
          select: { courseId: true },
        },
      },
    })

    assertResourceExists(lesson, AUTH_ERRORS.LESSON_NOT_FOUND)

    // Create or update progress
    const progress = await db.userProgress.upsert({
      where: {
        studentId_lessonId: {
          studentId: userId,
          lessonId,
        },
      },
      update: {
        isCompleted: true,
        completedAt: new Date(),
      },
      create: {
        studentId: userId,
        lessonId,
        isCompleted: true,
        completedAt: new Date(),
      },
    })

    // Update enrollment progress
    await EnrollmentService.updateEnrollmentProgress(userId, lesson.module.courseId)

    await db.systemActivityLog.create({
      data: {
        actorId: userId,
        action: LogAction.COMPLETE,
        entityType: EntityType.LESSON,
        entityId: lessonId,
        metadata: {
          lessonTitle: lesson.title,
          description: `Đã hoàn thành bài học: ${lesson.title}`,
        },
      },
    })

    return progress
  }
)
