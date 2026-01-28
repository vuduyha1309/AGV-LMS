import { VALIDATION_LIMITS, VALIDATION_MESSAGES } from "@/lib/constants"
import { LessonType } from "@prisma/client"
import { z } from "zod"

// Schema for creating a new lesson (atomic)
export const CreateLessonSchema = z.object({
  moduleId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID),
  title: z
    .string()
    .min(VALIDATION_LIMITS.LESSON.TITLE_MIN, VALIDATION_MESSAGES.LESSON.TITLE_MIN)
    .max(VALIDATION_LIMITS.LESSON.TITLE_MAX, VALIDATION_MESSAGES.LESSON.TITLE_MAX)
    .default("Bài học mới"),
  type: z.nativeEnum(LessonType).default(LessonType.VIDEO),
  duration: z.coerce
    .number()
    .min(VALIDATION_LIMITS.LESSON.DURATION_MIN, VALIDATION_MESSAGES.LESSON.DURATION_MIN)
    .max(VALIDATION_LIMITS.LESSON.DURATION_MAX, VALIDATION_MESSAGES.LESSON.DURATION_MAX)
    .optional(),
  videoUrl: z.string().optional(),
  content: z
    .string()
    .max(VALIDATION_LIMITS.LESSON.CONTENT_MAX, VALIDATION_MESSAGES.LESSON.CONTENT_MAX)
    .optional(),
  assignmentId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID).optional().nullable(),
})

export type CreateLessonInput = z.infer<typeof CreateLessonSchema>

// Schema for updating a lesson (atomic)
export const UpdateLessonSchema = z.object({
  lessonId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID),
  title: z
    .string()
    .min(VALIDATION_LIMITS.LESSON.TITLE_MIN, VALIDATION_MESSAGES.LESSON.TITLE_MIN)
    .max(VALIDATION_LIMITS.LESSON.TITLE_MAX, VALIDATION_MESSAGES.LESSON.TITLE_MAX)
    .optional(),
  type: z.nativeEnum(LessonType).optional(),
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
  assignmentId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID).optional().nullable(),
})

export type UpdateLessonInput = z.infer<typeof UpdateLessonSchema>

// Schema for deleting a lesson (atomic)
export const DeleteLessonSchema = z.object({
  lessonId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID),
})

export type DeleteLessonInput = z.infer<typeof DeleteLessonSchema>

// Schema for reordering lessons within a module (drag-drop)
export const ReorderLessonsSchema = z.object({
  moduleId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID),
  lessonIds: z
    .array(z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID))
    .min(1, "Danh sách bài học không được rỗng"),
})

export type ReorderLessonsInput = z.infer<typeof ReorderLessonsSchema>
