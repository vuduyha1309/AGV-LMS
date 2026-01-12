import { isValidUrl } from "@/lib/utils"
import { CategoryType, CourseLevel, CourseStatus, LessonType } from "@prisma/client"
import { z } from "zod"

export const LessonInputSchema = z
  .object({
    id: z.string(),
    title: z.string().min(1, "Tiêu đề không được để trống"),
    type: z.nativeEnum(LessonType),
    duration: z.coerce.number().optional(),
    content: z.string().optional(),
    videoUrl: z.string().optional(),
    assignmentId: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.duration || data.duration <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Thời lượng không được để trống",
        path: ["duration"],
      })
    }

    // Validate theo từng type
    switch (data.type) {
      case LessonType.VIDEO:
        if (!data.videoUrl || data.videoUrl.trim() === "") {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "URL Video không được để trống",
            path: ["videoUrl"],
          })
        } else if (!isValidUrl(data.videoUrl)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "URL Video không hợp lệ",
            path: ["videoUrl"],
          })
        }
        break

      case LessonType.TEXT:
        if (!data.content || data.content.trim() === "") {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Nội dung bài học không được để trống",
            path: ["content"],
          })
        }
        break
    }
  })

export const ModuleInputSchema = z.object({
  id: z.string(),
  index: z.number(),
  title: z.string().min(1, "Tên module không được để trống"),
  lessons: z.array(LessonInputSchema).default([]),
})

export const CreateCourseSchema = z.object({
  // Basic Info
  title: z.string().min(5, { message: "Tiêu đề phải có ít nhất 5 ký tự" }),
  description: z.string().optional(),
  categoryType: z.nativeEnum(CategoryType, { required_error: "Vui lòng chọn danh mục" }),
  level: z.nativeEnum(CourseLevel, { required_error: "Vui lòng chọn mức độ" }),
  status: z.nativeEnum(CourseStatus, { required_error: "Vui lòng chọn trạng thái" }),

  // Curriculum
  modules: z.array(ModuleInputSchema).optional().default([]),

  // Settings
  duration: z.coerce.number().optional(),
  maxStudents: z.coerce.number().min(1, "Phải có ít nhất 1 sinh viên").optional().default(100),
  price: z.coerce.number().min(0, "Giá không được âm").optional().default(0),
  imageUrl: z.string().url("URL không hợp lệ").optional().or(z.literal("")),
  autoEnroll: z.boolean().default(true),
  prerequisites: z.boolean().default(false),
})

export type CreateCourseInput = z.infer<typeof CreateCourseSchema>
export type ModuleInput = z.infer<typeof ModuleInputSchema>
export type LessonInput = z.infer<typeof LessonInputSchema>
