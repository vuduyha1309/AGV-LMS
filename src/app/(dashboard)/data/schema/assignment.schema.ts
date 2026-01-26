import { z } from "zod"

export const GetAssignmentsSchema = z.object({
  excludeCourseId: z.string().optional(),
  includeAssignmentId: z.string().optional(),
})

export type GetAssignmentsInput = z.infer<typeof GetAssignmentsSchema>

export const GetStudentAssignmentDetailSchema = z.object({
  assignmentId: z.string().min(1),
  lessonId: z.string().optional(),
})

export type GetStudentAssignmentDetailInput = z.infer<typeof GetStudentAssignmentDetailSchema>
