"use server"

import { InitCourseDraftSchema } from "@/app/(dashboard)/data/schema"
import { SILENT_DRAFT_CONFIG } from "@/lib/constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { resolver } from "@blitzjs/rpc"
import { CourseStatus, EntityType, LogAction, UserRole } from "@prisma/client"
import db from "db"

// Mutation to initialize a new course draft
export default resolver.pipe(
  resolver.zod(InitCourseDraftSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { title } = input

    // Create course with DRAFT status
    const course = await db.course.create({
      data: {
        title: title || SILENT_DRAFT_CONFIG.DEFAULT_TITLE,
        status: CourseStatus.DRAFT,
        teacherId,
      },
      select: {
        id: true,
        title: true,
        status: true,
        createdAt: true,
      },
    })

    // Log activity
    logActivity({
      actorId: teacherId,
      action: LogAction.CREATE,
      entityType: EntityType.COURSE,
      entityId: course.id,
      metadata: {
        id: course.id,
        title: course.title,
        isDraft: true,
      },
    }).catch((err) => {
      console.error("Failed to write activity log", err)
    })

    return course
  }
)
