import { AssignmentStatus, AssignmentType } from "@prisma/client"
import { z } from "zod"

export const CreateAssignmentSchema = z
  .object({
    title: z.string().min(1, "Tiêu đề không được để trống"),
    description: z.string().optional(),
    instructions: z.string().optional(),
    duration: z.number().optional(),
    maxScore: z.number().optional(),
    assignmentType: z.nativeEnum(AssignmentType).optional(),
    assignmentStatus: z
      .nativeEnum(AssignmentStatus, {
        errorMap: () => ({ message: "Vui lòng chọn trạng thái" }),
      })
      .default(AssignmentStatus.DRAFT),
    tags: z.array(z.string()).optional(),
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
    questions: z
      .array(
        z.object({
          question: z.string().min(1, "Câu hỏi không được để trống"),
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
    canSubmitLate: z.boolean().default(false),
    shouldRequireFileUpload: z.boolean().default(true),
  })
  .refine(
    (data) => {
      if (data.assignmentStatus === AssignmentStatus.PUBLISHED) {
        return (
          data.description?.trim() &&
          data.instructions?.trim() &&
          data.duration &&
          data.duration > 0 &&
          data.maxScore &&
          data.maxScore > 0 &&
          data.assignmentType &&
          data.tags?.length &&
          data.rubric?.length &&
          data.questions?.length
        )
      }
      return true
    },
    {
      message:
        "Khi công khai, phải điền đầy đủ: Mô tả, Hướng dẫn, Thời lượng, Điểm, Loại, Tags, Tiêu chí, Câu hỏi",
      path: ["assignmentStatus"],
    }
  )

export type CreateAssignmentInput = z.infer<typeof CreateAssignmentSchema>
