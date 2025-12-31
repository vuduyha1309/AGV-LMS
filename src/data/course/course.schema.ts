import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"
import { z } from "zod"

export const CreateCourseSchema = z.object({
  title: z.string().min(5, { message: "Tiêu đề phải có ít nhất 5 ký tự" }),
  description: z.string().optional(),
  categoryType: z.nativeEnum(CategoryType, { required_error: "Vui lòng chọn danh mục" }),
  level: z.nativeEnum(CourseLevel, { required_error: "Vui lòng chọn mức độ" }),
  status: z.nativeEnum(CourseStatus, { required_error: "Vui lòng chọn trạng thái" }),
})

export type CreateCourseInput = z.infer<typeof CreateCourseSchema>
