import { AssignmentType } from "@prisma/client"
import { z } from "zod"

export const CreateAssignmentSchema = z.object({
  title: z.string().min(1, "Tiêu đề không được để trống"),
  description: z.string().optional(),
  courseId: z.string().min(1, "Vui lòng chọn khóa học"),
  instructions: z.string().optional(),
  deadline: z.string().optional(),
  maxScore: z.number().default(100),
  assignmentType: z.nativeEnum(AssignmentType).optional(),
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
  canSubmitLate: z.boolean().default(false),
  shouldRequireFileUpload: z.boolean().default(true),
})

export type CreateAssignmentInput = z.infer<typeof CreateAssignmentSchema>
