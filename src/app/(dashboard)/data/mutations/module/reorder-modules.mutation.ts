"use server"

import { ReorderModulesSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { resolver } from "@blitzjs/rpc"
import { AuthorizationError } from "blitz"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(ReorderModulesSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }

    const { courseId, moduleIds } = input

    // Verify course ownership
    const course = await db.course.findUnique({
      where: { id: courseId, teacherId },
      select: { id: true },
    })

    assertResourceExists(course, AUTH_ERRORS.COURSE_NOT_FOUND)

    // Batch update positions
    await db.$transaction(
      moduleIds.map((moduleId, index) =>
        db.module.update({
          where: { id: moduleId },
          data: { position: index },
        })
      )
    )

    // Return updated modules
    const modules = await db.module.findMany({
      where: { courseId },
      orderBy: { position: "asc" },
      select: {
        id: true,
        title: true,
        position: true,
      },
    })

    return modules
  }
)
