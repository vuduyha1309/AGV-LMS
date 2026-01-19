"use server"

import { ReorderLessonsSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { resolver } from "@blitzjs/rpc"
import { AuthorizationError } from "blitz"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(ReorderLessonsSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }

    const { moduleId, lessonIds } = input

    // Verify module ownership
    const existingModule = await db.module.findFirst({
      where: {
        id: moduleId,
        course: { teacherId },
      },
      select: { id: true },
    })

    assertResourceExists(existingModule, AUTH_ERRORS.MODULE_NOT_FOUND)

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
