import { ASSIGNMENT_VALIDATION_ERRORS } from "@/lib/constants"
import { AssignmentStatus } from "@prisma/client"
import { z } from "zod"

export const UpdateAssignmentSchema = z
  .object({
    id: z.string().min(1, ASSIGNMENT_VALIDATION_ERRORS.ID_REQUIRED),
    title: z.string().min(1, ASSIGNMENT_VALIDATION_ERRORS.titleRequired),
    instructions: z.string().optional(),
    description: z.string().optional(),
    duration: z.number().optional(),
    maxScore: z.number().optional(),
    assignmentStatus: z.nativeEnum(AssignmentStatus).optional(),
    tags: z.array(z.string()).optional(),
    rubric: z.unknown().optional(),
    canSubmitLate: z.boolean().optional(),
    shouldRequireFileUpload: z.boolean().optional(),
    questions: z
      .array(
        z.object({
          id: z.string().optional(),
          question: z.string(),
          content: z.unknown().optional(),
          answer: z.unknown().optional(),
        })
      )
      .optional(),
    files: z
      .array(
        z.object({
          id: z.string().optional(),
          fileName: z.string(),
          objectKey: z.string(),
          fileSize: z.number().nullable().optional(),
          fileType: z.string().optional(),
        })
      )
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.assignmentStatus === AssignmentStatus.PUBLISHED) {
      if (!data.title || data.title.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["title"],
          message: ASSIGNMENT_VALIDATION_ERRORS.titleRequired,
        })
      }
      if (!data.description || data.description.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["description"],
          message: ASSIGNMENT_VALIDATION_ERRORS.descriptionRequired,
        })
      }
      if (!data.instructions || data.instructions.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["instructions"],
          message: ASSIGNMENT_VALIDATION_ERRORS.instructionsRequired,
        })
      }
      if (!data.duration || data.duration <= 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["duration"],
          message: ASSIGNMENT_VALIDATION_ERRORS.durationRequired,
        })
      }
      if (!data.maxScore || data.maxScore <= 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["maxScore"],
          message: ASSIGNMENT_VALIDATION_ERRORS.maxScoreRequired,
        })
      }
      if (!data.questions || data.questions.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["questions"],
          message: ASSIGNMENT_VALIDATION_ERRORS.questionsRequired,
        })
      }
      if (!data.rubric || (Array.isArray(data.rubric) && data.rubric.length === 0)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["rubric"],
          message: ASSIGNMENT_VALIDATION_ERRORS.rubricRequired,
        })
      }
    }
  })

export type UpdateAssignmentInput = z.infer<typeof UpdateAssignmentSchema>
