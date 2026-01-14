import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"
import { z } from "zod"

// Schema for initializing a silent draft
export const InitCourseDraftSchema = z.object({
  title: z.string().min(1, "Tiêu đề không được để trống"),
})

export type InitCourseDraftInput = z.infer<typeof InitCourseDraftSchema>

// Schema for hybrid auto-save
export const UpdateCourseDraftSchema = z.object({
  courseId: z.string().uuid("ID khóa học không hợp lệ"),
  formData: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    categoryType: z.nativeEnum(CategoryType).optional(),
    level: z.nativeEnum(CourseLevel).optional(),
    imageUrl: z.string().optional(),
    maxStudents: z.coerce.number().optional(),
    price: z.coerce.number().optional(),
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
