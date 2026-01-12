import { z } from "zod"

// Get available students input
export const GetAvailableStudentsSchema = z.object({
  courseId: z.string(),
  search: z.string().optional(),
})

export type GetAvailableStudentsInput = z.infer<typeof GetAvailableStudentsSchema>

// Enroll students input
export const EnrollStudentsSchema = z.object({
  courseId: z.string(),
  studentIds: z.array(z.string()).min(1),
})

export type EnrollStudentsInput = z.infer<typeof EnrollStudentsSchema>
