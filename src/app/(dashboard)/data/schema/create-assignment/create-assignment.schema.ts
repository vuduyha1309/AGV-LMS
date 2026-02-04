import { DEFAULT_VALUES } from "@/lib/constants"
import { ASSIGNMENT_VALIDATION_ERRORS } from "@/lib/constants/assignment-validation"
import { AssignmentStatus } from "@prisma/client"
import { z } from "zod"

export const CreateAssignmentSchema = z
  .object({
    title: z.string().min(1, ASSIGNMENT_VALIDATION_ERRORS.titleRequired),
    description: z.string().optional(),
    instructions: z.string().optional(),
    duration: z.number().optional(),
    maxScore: z.number().optional(),
    assignmentStatus: z
      .nativeEnum(AssignmentStatus, {
        errorMap: () => ({ message: ASSIGNMENT_VALIDATION_ERRORS.statusInvalid }),
      })
      .default(AssignmentStatus.DRAFT),
    tags: z.array(z.string()).optional(),
    rubric: z
      .array(
        z.object({
          id: z.string(),
          title: z.string().min(1, ASSIGNMENT_VALIDATION_ERRORS.rubricRequired),
          description: z.string().min(1, ASSIGNMENT_VALIDATION_ERRORS.rubricRequired),
          points: z.number().positive(ASSIGNMENT_VALIDATION_ERRORS.rubricRequired),
        })
      )
      .optional(),
    questions: z
      .array(
        z.object({
          question: z.string().optional(),
          content: z.any().optional(),
          answer: z.any().optional(),
        })
      )
      .optional(),
    files: z
      .array(
        z.object({
          fileName: z.string(),
          objectKey: z.string(),
          fileSize: z.number(),
          fileType: z.string(),
        })
      )
      .optional(),
    createBy: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.assignmentStatus === AssignmentStatus.PUBLISHED) {
        return (
          data.description?.trim() &&
          data.instructions?.trim() &&
          data.duration &&
          data.duration > DEFAULT_VALUES.MIN_DURATION &&
          data.maxScore &&
          data.maxScore > DEFAULT_VALUES.MIN_ASSIGNMENT_SCORE &&
          data.tags?.length &&
          data.rubric?.length &&
          data.questions?.length
        )
      }
      return true
    },
    {
      message: ASSIGNMENT_VALIDATION_ERRORS.publishedValidation,
      path: ["assignmentStatus"],
    }
  )

export type CreateAssignmentInput = z.infer<typeof CreateAssignmentSchema>
