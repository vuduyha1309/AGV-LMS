import { VALIDATION_LIMITS, VALIDATION_MESSAGES } from "@/lib/constants"
import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"
import { z } from "zod"

// Schema for initializing a silent draft
export const InitCourseDraftSchema = z.object({
  title: z
    .string()
    // .min(VALIDATION_LIMITS.COURSE.TITLE_MIN, VALIDATION_MESSAGES.COURSE.TITLE_MIN)
    .max(VALIDATION_LIMITS.COURSE.TITLE_MAX, VALIDATION_MESSAGES.COURSE.TITLE_MAX),
})

export type InitCourseDraftInput = z.infer<typeof InitCourseDraftSchema>

// Schema for hybrid auto-save
export const UpdateCourseDraftSchema = z.object({
  courseId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID),
  formData: z.object({
    title: z
      .string()
      .max(VALIDATION_LIMITS.COURSE.TITLE_MAX, VALIDATION_MESSAGES.COURSE.TITLE_MAX)
      .optional(),
    description: z
      .string()
      .max(VALIDATION_LIMITS.COURSE.DESCRIPTION_MAX, VALIDATION_MESSAGES.COURSE.DESCRIPTION_MAX)
      .optional(),
    categoryType: z.nativeEnum(CategoryType).optional(),
    level: z.nativeEnum(CourseLevel).optional(),
    imageUrl: z.string().optional(),
    maxStudents: z.coerce
      .number()
      .max(VALIDATION_LIMITS.COURSE.MAX_STUDENTS_MAX, VALIDATION_MESSAGES.COURSE.MAX_STUDENTS_MAX)
      .optional(),
    autoEnroll: z.boolean().optional(),
    status: z.nativeEnum(CourseStatus).optional(),
  }),
})

export type UpdateCourseDraftInput = z.infer<typeof UpdateCourseDraftSchema>

// Schema for publishing a course
export const PublishCourseSchema = z.object({
  courseId: z.string().uuid("ID khóa học không hợp lệ"),
  targetStatus: z.nativeEnum(CourseStatus).optional(),
})

export type PublishCourseInput = z.infer<typeof PublishCourseSchema>

// Draft metadata structure
export interface CourseDraftMetadataType {
  formData: {
    title?: string
    description?: string
    categoryType?: CategoryType
    level?: CourseLevel
    imageUrl?: string
    maxStudents?: number
    price?: number
    autoEnroll?: boolean
  }
  savedAt: string
}
