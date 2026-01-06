import { Course, Lesson, Module, User } from "@prisma/client"
import { z } from "zod"

export const GetCourseDetailSchema = z.object({
  courseId: z.string(),
})

export type GetCourseDetailInput = z.infer<typeof GetCourseDetailSchema>

export type ModuleDetail = Module & {
  lessons: Lesson[]
}

export type CourseDetailData = Course & {
  teacher: Pick<User, "id" | "name" | "email" | "image">
  modules: ModuleDetail[]
  _count: {
    enrollments: number
    modules: number
  }
}
