import { VALIDATION_LIMITS, VALIDATION_MESSAGES } from "@/lib/constants"
import { isValidUrl } from "@/lib/utils"
import { CategoryType, CourseLevel, CourseStatus, LessonType } from "@prisma/client"
import { z } from "zod"

export const LessonInputSchema = z
  .object({
    id: z.string(),
    title: z
      .string()
      .min(VALIDATION_LIMITS.LESSON.TITLE_MIN, VALIDATION_MESSAGES.LESSON.TITLE_MIN)
      .max(VALIDATION_LIMITS.LESSON.TITLE_MAX, VALIDATION_MESSAGES.LESSON.TITLE_MAX),
    type: z.nativeEnum(LessonType),
    duration: z.coerce
      .number()
      .min(VALIDATION_LIMITS.LESSON.DURATION_MIN, VALIDATION_MESSAGES.LESSON.DURATION_MIN)
      .max(VALIDATION_LIMITS.LESSON.DURATION_MAX, VALIDATION_MESSAGES.LESSON.DURATION_MAX)
      .optional(),
    content: z
      .string()
      .max(VALIDATION_LIMITS.LESSON.CONTENT_MAX, VALIDATION_MESSAGES.LESSON.CONTENT_MAX)
      .optional(),
    videoUrl: z.string().optional(),
    assignmentId: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.duration || data.duration <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: VALIDATION_MESSAGES.LESSON.DURATION_REQUIRED,
        path: ["duration"],
      })
    }

    // Validate theo từng type
    switch (data.type) {
      case LessonType.VIDEO:
        if (!data.videoUrl || data.videoUrl.trim() === "") {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: VALIDATION_MESSAGES.LESSON.VIDEO_URL_REQUIRED,
            path: ["videoUrl"],
          })
        } else if (!isValidUrl(data.videoUrl)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: VALIDATION_MESSAGES.LESSON.VIDEO_URL_INVALID,
            path: ["videoUrl"],
          })
        }
        break

      case LessonType.TEXT:
        if (!data.content || data.content.trim() === "") {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: VALIDATION_MESSAGES.LESSON.CONTENT_REQUIRED,
            path: ["content"],
          })
        }
        break
    }
  })

export const ModuleInputSchema = z.object({
  id: z.string(),
  index: z.number(),
  title: z
    .string()
    .min(VALIDATION_LIMITS.MODULE.TITLE_MIN, VALIDATION_MESSAGES.MODULE.TITLE_MIN)
    .max(VALIDATION_LIMITS.MODULE.TITLE_MAX, VALIDATION_MESSAGES.MODULE.TITLE_MAX),
  lessons: z.array(LessonInputSchema).default([]),
})

export const CreateCourseSchema = z.object({
  // Basic Info
  title: z
    .string()
    .min(VALIDATION_LIMITS.COURSE.TITLE_MIN, VALIDATION_MESSAGES.COURSE.TITLE_MIN)
    .max(VALIDATION_LIMITS.COURSE.TITLE_MAX, VALIDATION_MESSAGES.COURSE.TITLE_MAX),
  description: z
    .string()
    .max(VALIDATION_LIMITS.COURSE.DESCRIPTION_MAX, VALIDATION_MESSAGES.COURSE.DESCRIPTION_MAX)
    .optional(),
  categoryType: z.nativeEnum(CategoryType, { required_error: "Vui lòng chọn danh mục" }),
  level: z.nativeEnum(CourseLevel, { required_error: "Vui lòng chọn mức độ" }),
  status: z.nativeEnum(CourseStatus, { required_error: "Vui lòng chọn trạng thái" }),

  // Curriculum
  modules: z.array(ModuleInputSchema).optional().default([]),

  // Settings
  duration: z.coerce.number().optional(),
  maxStudents: z.coerce
    .number()
    .min(VALIDATION_LIMITS.COURSE.MAX_STUDENTS_MIN, VALIDATION_MESSAGES.COURSE.MAX_STUDENTS_MIN)
    .max(VALIDATION_LIMITS.COURSE.MAX_STUDENTS_MAX, VALIDATION_MESSAGES.COURSE.MAX_STUDENTS_MAX)
    .optional()
    .default(100),
  imageUrl: z.string().optional().or(z.literal("")),
})

export type CreateCourseInput = z.infer<typeof CreateCourseSchema>
export type ModuleInput = z.infer<typeof ModuleInputSchema>
export type LessonInput = z.infer<typeof LessonInputSchema>
