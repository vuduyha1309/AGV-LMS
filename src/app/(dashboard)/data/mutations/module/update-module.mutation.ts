"use server"

import { UpdateModuleSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { resolver } from "@blitzjs/rpc"
import { AuthorizationError } from "blitz"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(UpdateModuleSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }

    const { moduleId, title } = input

    // Verify module ownership via course
    const existingModule = await db.module.findFirst({
      where: {
        id: moduleId,
        course: { teacherId },
      },
      select: { id: true },
    })

    assertResourceExists(existingModule, AUTH_ERRORS.MODULE_NOT_FOUND)

    // Update module
    const modulee = await db.module.update({
      where: { id: moduleId },
      data: { title },
      select: {
        id: true,
        title: true,
        position: true,
      },
    })

    return modulee
  }
)
