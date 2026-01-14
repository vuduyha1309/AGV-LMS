"use server"

import { CourseDraftMetadataType, UpdateCourseDraftSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import { CourseStatus, Prisma } from "@prisma/client"
import db from "db"

/**
 * Hybrid auto-save mutation:
 * - DRAFT status: Update directly to main columns
 * - PUBLISHED status: Update to draftMetadata column (preserves live data)
 */
export default resolver.pipe(
  resolver.zod(UpdateCourseDraftSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { courseId, formData } = input

    // Get current course status
    const existingCourse = await db.course.findUnique({
      where: { id: courseId, teacherId },
      select: { id: true, status: true },
    })

    if (!existingCourse) {
      throw new Error("Không tìm thấy khóa học hoặc bạn không có quyền chỉnh sửa")
    }

    // Hybrid logic based on status
    if (existingCourse.status === CourseStatus.DRAFT) {
      // DRAFT: Update directly to main columns
      const course = await db.course.update({
        where: { id: courseId },
        data: {
          title: formData.title,
          description: formData.description,
          categoryType: formData.categoryType,
          level: formData.level,
          imageUrl: formData.imageUrl,
          maxStudents: formData.maxStudents,
          price: formData.price,
          isAutoEnroll: formData.autoEnroll,
          // Lưu status nếu có (chỉ gửi khi Submit)
          ...(formData.status && { status: formData.status }),
          // Clear draftMetadata when updating DRAFT directly
          draftMetadata: Prisma.DbNull,
        },
        select: {
          id: true,
          status: true,
          updatedAt: true,
        },
      })

      return course
    }

    // PUBLISHED: Update to draftMetadata column only
    const draftMetadata: CourseDraftMetadataType = {
      formData,
      savedAt: new Date().toISOString(),
    }

    const course = await db.course.update({
      where: { id: courseId },
      data: {
        draftMetadata: draftMetadata as unknown as Prisma.InputJsonValue,
      },
      select: {
        id: true,
        status: true,
        updatedAt: true,
      },
    })

    return course
  }
)
