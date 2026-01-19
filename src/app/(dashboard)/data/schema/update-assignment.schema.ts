import { AssignmentStatus } from "@prisma/client"
import { z } from "zod"

export const UpdateAssignmentSchema = z.object({
  id: z.string().min(1, "Assignment ID is required"),
  title: z.string().optional(),
  description: z.string().optional(),
  instructions: z.string().optional(),
  duration: z.number().int().min(0).optional(),
  maxScore: z.number().min(0).optional(),
  rubric: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        description: z.string(),
        points: z.number(),
      })
    )
    .optional(),
  tags: z.array(z.string()).optional(),
  canSubmitLate: z.boolean().optional(),
  shouldRequireFileUpload: z.boolean().optional(),
  shouldShuffleQuestions: z.boolean().optional(),
  assignmentStatus: z.nativeEnum(AssignmentStatus).optional(),
})

export type UpdateAssignmentInput = z.infer<typeof UpdateAssignmentSchema>
