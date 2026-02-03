"use server"

import { DeleteModuleSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { EnrollmentService } from "@/lib/hooks/services/enrollment.service"
import { resolver } from "@blitzjs/rpc"
import { AuthorizationError } from "blitz"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(DeleteModuleSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }

    const { moduleId } = input

    // Verify module ownership
    const existingModule = await db.module.findFirst({
      where: {
        id: moduleId,
        course: { teacherId },
      },
      select: { id: true, courseId: true, position: true },
    })

    assertResourceExists(existingModule, AUTH_ERRORS.MODULE_NOT_FOUND)

    // Delete module also deletes lessons
    await db.module.delete({
      where: { id: moduleId },
    })

    // Reorder remaining modules to fill the gap
    await db.module.updateMany({
      where: {
        courseId: existingModule.courseId,
        position: { gt: existingModule.position },
      },
      data: {
        position: { decrement: 1 },
      },
    })

    // Update course progress for all students
    await EnrollmentService.updateAllEnrollmentsProgress(existingModule.courseId)

    return { success: true, deletedId: moduleId }
  }
)
