"use server"

import { CourseDraftMetadataType, PublishCourseSchema } from "@/app/(dashboard)/data/schema"
import { NotificationService } from "@/app/hooks/services/notification.service"
import { logActivity } from "@/lib/helpers/activity-log"
import { resolver } from "@blitzjs/rpc"
import { CourseStatus, EntityType, LogAction, Prisma } from "@prisma/client"
import db from "db"

/**
 * Publish a course:
 * 1. If draftMetadata exists, merge it into main columns
 * 2. Set status to PUBLISHED
 * 3. Clear draftMetadata
 */
export default resolver.pipe(
  resolver.zod(PublishCourseSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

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

    if (!existingCourse) {
      throw new Error("Không tìm thấy khóa học hoặc bạn không có quyền chỉnh sửa")
    }

    // Prepare update data - dùng targetStatus từ form, mặc định PUBLISHED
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

    // Log activity and send notifications (non-blocking)
    Promise.allSettled([
      logActivity({
        actorId: teacherId,
        action: LogAction.PUBLISH,
        entityType: EntityType.COURSE,
        entityId: course.id,
        metadata: { title: course.title },
      }),
      NotificationService.notifyCourseUpdate(courseId, course.title, teacherId),
    ])

    return course
  }
)
