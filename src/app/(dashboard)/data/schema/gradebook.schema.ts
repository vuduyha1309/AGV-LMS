import { z } from "zod"

// Input schema for specific gradebook queries
export const GetGradebookStatsSchema = z.object({
  courseId: z.string(),
})

export const GetGradebookAssignmentsSchema = z.object({
  courseId: z.string(),
  search: z.string().optional(),
})

export const GetCourseGradebookSchema = z.object({
  courseId: z.string(),
  search: z.string().optional(),
})

export type GetGradebookStatsInput = z.infer<typeof GetGradebookStatsSchema>
export type GetGradebookAssignmentsInput = z.infer<typeof GetGradebookAssignmentsSchema>
export type GetCourseGradebookInput = z.infer<typeof GetCourseGradebookSchema>
