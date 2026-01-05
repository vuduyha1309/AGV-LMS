import { CategoryType, CourseLevel, CourseStatus, LessonType } from "@prisma/client"
import { z } from "zod"

export const LessonSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Tiêu đề không được để trống"),
  type: z.nativeEnum(LessonType),
  duration: z.string().min(1, "Thời lượng bắt buộc"),
  isCompleted: z.boolean().optional(),
})

export const ModuleSchema = z.object({
  id: z.string(),
  index: z.number(),
  title: z.string().min(1, "Tên module không được để trống"),
  lessons: z.array(LessonSchema),
})

export const CreateCourseSchema = z.object({
  title: z.string().min(5, { message: "Tiêu đề phải có ít nhất 5 ký tự" }),
  description: z.string().optional(),
  categoryType: z.nativeEnum(CategoryType, { required_error: "Vui lòng chọn danh mục" }),
  level: z.nativeEnum(CourseLevel, { required_error: "Vui lòng chọn mức độ" }),
  status: z.nativeEnum(CourseStatus, { required_error: "Vui lòng chọn trạng thái" }),
  // modules: z.array(ModuleSchema).optional().default([]),
  duration: z.number().optional(),
  maxStudents: z.number().optional().default(100),
  price: z.number().optional().default(0),
  thumbnailUrl: z.string().url("URL không hợp lệ").optional().or(z.literal("")),
  autoEnroll: z.boolean().default(true),
  prerequisites: z.boolean().default(false),
})

export type CreateCourseInput = z.infer<typeof CreateCourseSchema>
export type ModuleData = z.infer<typeof ModuleSchema>
export type LessonData = z.infer<typeof LessonSchema>
