"use server"
import { CompleteLessonSchema } from "@/app/(dashboard)/data/schema/lesson-viewer.schema"
import { ARRAY_LENGTH, AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction } from "@prisma/client"
import { AuthorizationError, Ctx } from "blitz"
import db from "db"

// enrollment progress
async function updateEnrollmentProgress(userId: string, courseId: string) {
  const totalLessons = await db.lesson.count({
    where: {
      module: { courseId },
    },
  })

  if (totalLessons === ARRAY_LENGTH.EMPTY) return

  // Count completed lessons
  const completedLessons = await db.userProgress.count({
    where: {
      studentId: userId,
      isCompleted: true,
      lesson: {
        module: { courseId },
      },
    },
  })

  const progress = Math.round((completedLessons / totalLessons) * 100)

  // Update enrollment
  await db.enrollment.updateMany({
    where: {
      studentId: userId,
      courseId,
    },
    data: {
      progress,
      lastActiveAt: new Date(),
      ...(progress === ARRAY_LENGTH.COMPLETED ? { completedAt: new Date() } : {}),
    },
  })
}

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
    await updateEnrollmentProgress(userId, lesson.module.courseId)

    await db.systemActivityLog.create({
      data: {
        actorId: userId,
        action: LogAction.UPDATE,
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
