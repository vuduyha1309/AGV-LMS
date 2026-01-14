import { StudentCourseFilterStatus } from "@/lib/types/course.types"
import { z } from "zod"

// Schema cho query input
export const GetStudentCoursesSchema = z.object({
  search: z.string().optional(),
  status: z.nativeEnum(StudentCourseFilterStatus).optional(),
})

export type GetStudentCoursesInput = z.infer<typeof GetStudentCoursesSchema>
