import { z } from "zod"

// Available student result
export interface AvailableStudentResult {
  id: string
  name: string | null
  email: string
  image: string | null
  studentCode: string
}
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
