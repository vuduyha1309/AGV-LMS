import { AssignmentStatus } from "@prisma/client"
import { z } from "zod"

export const UpdateAssignmentSchema = z
  .object({
    id: z.string().min(1, "Assignment ID is required"),
    title: z.string().min(1, "Tiêu đề không được để trống").optional(),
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
          message: "Tiêu đề không được để trống khi công khai bài tập",
        })
      }
      if (!data.description || data.description.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["description"],
          message: "Mô tả ngắn không được để trống khi công khai bài tập",
        })
      }
      if (!data.instructions || data.instructions.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["instructions"],
          message: "Hướng dẫn không được để trống khi công khai bài tập",
        })
      }
      if (!data.duration || data.duration <= 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["duration"],
          message: "Thời lượng phải lớn hơn 0 khi công khai bài tập",
        })
      }
      if (!data.maxScore || data.maxScore <= 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["maxScore"],
          message: "Điểm tối đa phải lớn hơn 0 khi công khai bài tập",
        })
      }
      if (!data.questions || data.questions.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["questions"],
          message: "Phải có ít nhất một câu hỏi khi công khai bài tập",
        })
      }
      if (!data.rubric || (Array.isArray(data.rubric) && data.rubric.length === 0)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["rubric"],
          message: "Phải có ít nhất một tiêu chí chấm điểm khi công khai bài tập",
        })
      }
    }
  })

export type UpdateAssignmentInput = z.infer<typeof UpdateAssignmentSchema>
