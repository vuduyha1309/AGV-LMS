"use server"

import { CourseDraftMetadataType, PublishCourseSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { NotificationService } from "@/lib/hooks/services/notification.service"
import { resolver } from "@blitzjs/rpc"
import { CourseStatus, EntityType, LogAction, Prisma, UserRole } from "@prisma/client"
import db from "db"

// Publish a course:
// 1. If draftMetadata exists, merge it into main columns
// 2. Set status to PUBLISHED
// 3. Clear draftMetadata
export default resolver.pipe(
  resolver.zod(PublishCourseSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    const { courseId, targetStatus } = input

    // Get current course with draftMetadata
    const existingCourse = await db.course.findUnique({
      where: { id: courseId, teacherId },
      select: {
        id: true,
        title: true,
        status: true,
        draftMetadata: true,
      },
    })

    assertResourceExists(existingCourse, AUTH_ERRORS.COURSE_NOT_FOUND)

    // Prepare update data
    const updateData: Prisma.CourseUpdateInput = {
      status: targetStatus ?? CourseStatus.PUBLISHED,
      draftMetadata: Prisma.DbNull,
    }

    // Merge draftMetadata if exists
    if (existingCourse.draftMetadata) {
      const metadata = existingCourse.draftMetadata as unknown as CourseDraftMetadataType
      const { formData } = metadata

      if (formData.title !== undefined) updateData.title = formData.title
      if (formData.description !== undefined) updateData.description = formData.description
      if (formData.categoryType !== undefined) updateData.categoryType = formData.categoryType
      if (formData.level !== undefined) updateData.level = formData.level
      if (formData.imageUrl !== undefined) updateData.imageUrl = formData.imageUrl
      if (formData.maxStudents !== undefined) updateData.maxStudents = formData.maxStudents
      if (formData.price !== undefined) updateData.price = formData.price
      if (formData.autoEnroll !== undefined) updateData.isAutoEnroll = formData.autoEnroll
    }

    // Update course
    const course = await db.course.update({
      where: { id: courseId },
      data: updateData,
      select: {
        id: true,
        title: true,
        status: true,
        updatedAt: true,
      },
    })

    // Non-blocking side effects
    void Promise.allSettled([
      logActivity({
        actorId: teacherId,
        action: LogAction.PUBLISH,
        entityType: EntityType.COURSE,
        entityId: course.id,
        metadata: { title: course.title },
      }),
      NotificationService.notifyCourseUpdate(courseId, course.title, teacherId),
    ]).catch((err) => {
      console.error("Failed to execute side effects:", err)
    })

    return course
  }
)
