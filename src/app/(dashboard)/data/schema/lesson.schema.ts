import { LessonType } from "@prisma/client"
import { z } from "zod"

// Schema for creating a new lesson (atomic)
export const CreateLessonSchema = z.object({
  moduleId: z.string().uuid("ID module không hợp lệ"),
  title: z.string().min(1, "Tiêu đề bài học không được để trống").default("Bài học mới"),
  type: z.nativeEnum(LessonType).default(LessonType.VIDEO),
  duration: z.coerce.number().min(0).optional(),
  videoUrl: z.string().optional(),
  content: z.string().optional(),
  assignmentId: z.string().uuid().optional().nullable(),
})

export type CreateLessonInput = z.infer<typeof CreateLessonSchema>

// Schema for updating a lesson (atomic)
export const UpdateLessonSchema = z.object({
  lessonId: z.string().uuid("ID bài học không hợp lệ"),
  title: z.string().min(1, "Tiêu đề không được để trống").optional(),
  type: z.nativeEnum(LessonType).optional(),
  duration: z.coerce.number().min(0).optional(),
  content: z.string().optional(),
  videoUrl: z.string().optional(),
  assignmentId: z.string().uuid().optional().nullable(),
})

export type UpdateLessonInput = z.infer<typeof UpdateLessonSchema>

// Schema for deleting a lesson (atomic)
export const DeleteLessonSchema = z.object({
  lessonId: z.string().uuid("ID bài học không hợp lệ"),
})

export type DeleteLessonInput = z.infer<typeof DeleteLessonSchema>

// Schema for reordering lessons within a module (drag-drop)
export const ReorderLessonsSchema = z.object({
  moduleId: z.string().uuid("ID module không hợp lệ"),
  lessonIds: z.array(z.string().uuid()).min(1, "Danh sách bài học không được rỗng"),
})

export type ReorderLessonsInput = z.infer<typeof ReorderLessonsSchema>
