import { z } from "zod"

export const GetCourseDetailSchema = z.object({
  courseId: z.string(),
})

export type GetCourseDetailInput = z.infer<typeof GetCourseDetailSchema>
