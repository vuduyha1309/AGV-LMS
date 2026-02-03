import { ASSIGNMENT_VALIDATION } from "@/lib/constants/assignment.constants"
import { AssignmentStatus } from "@prisma/client"
import { z } from "zod"

export const UpdateAssignmentSchema = z.object({
  id: z.string().min(1, "Assignment ID is required"),
  title: z
    .string()
    .max(
      ASSIGNMENT_VALIDATION.TITLE_MAX_LENGTH,
      `Tiêu đề không được vượt quá ${ASSIGNMENT_VALIDATION.TITLE_MAX_LENGTH} ký tự`
    )
    .optional(),
  description: z
    .string()
    .max(
      ASSIGNMENT_VALIDATION.DESCRIPTION_MAX_LENGTH,
      `Mô tả không được vượt quá ${ASSIGNMENT_VALIDATION.DESCRIPTION_MAX_LENGTH} ký tự`
    )
    .optional(),
  instructions: z
    .string()
    .max(
      ASSIGNMENT_VALIDATION.INSTRUCTIONS_MAX_LENGTH,
      `Hướng dẫn không được vượt quá ${ASSIGNMENT_VALIDATION.INSTRUCTIONS_MAX_LENGTH} ký tự`
    )
    .optional(),
  duration: z.number().int().min(0).optional(),
  maxScore: z.number().min(0).optional(),
  rubric: z
    .array(
      z.object({
        id: z.string(),
        title: z
          .string()
          .max(
            ASSIGNMENT_VALIDATION.RUBRIC_TITLE_MAX_LENGTH,
            `Tiêu chí không được vượt quá ${ASSIGNMENT_VALIDATION.RUBRIC_TITLE_MAX_LENGTH} ký tự`
          ),
        description: z
          .string()
          .max(
            ASSIGNMENT_VALIDATION.RUBRIC_DESCRIPTION_MAX_LENGTH,
            `Mô tả tiêu chí không được vượt quá ${ASSIGNMENT_VALIDATION.RUBRIC_DESCRIPTION_MAX_LENGTH} ký tự`
          ),
        points: z.number(),
      })
    )
    .optional(),
  tags: z.array(z.string()).optional(),
  canSubmitLate: z.boolean().optional(),
  shouldShuffleQuestions: z.boolean().optional(),
  assignmentStatus: z.nativeEnum(AssignmentStatus).optional(),
})

export type UpdateAssignmentInput = z.infer<typeof UpdateAssignmentSchema>
