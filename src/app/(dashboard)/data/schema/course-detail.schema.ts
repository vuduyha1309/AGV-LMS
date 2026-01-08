import { Course, Lesson, Module, User, UserProgress } from "@prisma/client"
import { z } from "zod"

export const GetCourseDetailSchema = z.object({
  courseId: z.string(),
})

export type GetCourseDetailInput = z.infer<typeof GetCourseDetailSchema>

export type LessonDetail = Lesson & {
  userProgress: Pick<UserProgress, "isCompleted">[]
}

export type ModuleDetail = Module & {
  lessons: LessonDetail[]
}

export type CourseDetailData = Course & {
  teacher: Pick<User, "id" | "name" | "email" | "image">
  modules: ModuleDetail[]
  _count: {
    enrollments: number
    modules: number
  }
}
