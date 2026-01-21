"use server"

import { CreateLessonSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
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

    const { moduleId, title, type, duration, videoUrl, assignmentId } = input

    // Verify module ownership via course
    const existingModule = await db.module.findFirst({
      where: {
        id: moduleId,
        course: { teacherId },
      },
      select: { id: true },
    })

    assertResourceExists(existingModule, AUTH_ERRORS.MODULE_NOT_FOUND)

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
        duration,
        videoUrl,
        assignmentId,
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
