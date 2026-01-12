import { z } from "zod"
// Input schema for query
export const GetCourseGradebookSchema = z.object({
  courseId: z.string(),
  search: z.string().optional(),
})

export type GetCourseGradebookInput = z.infer<typeof GetCourseGradebookSchema>
