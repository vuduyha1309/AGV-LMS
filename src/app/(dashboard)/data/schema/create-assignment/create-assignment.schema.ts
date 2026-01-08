import { AssignmentStatus, AssignmentType } from "@prisma/client"
import { z } from "zod"

export const CreateAssignmentSchema = z.object({
  title: z.string().min(1, "Tiêu đề không được để trống"),
  description: z.string().min(1, "Mô tả ngắn không được để trống"),
  courseId: z.string().min(1, "Vui lòng chọn khóa học"),
  instructions: z.string().min(1, "Hướng dẫn chi tiết không được để trống"),
  deadline: z.string().min(1, "Hạn nộp không được để trống"),
  maxScore: z.number().min(1, "Điểm tối đa phải lớn hơn 0"),
  assignmentType: z.nativeEnum(AssignmentType, {
    errorMap: () => ({ message: "Vui lòng chọn loại bài tập" }),
  }),
  assignmentStatus: z
    .nativeEnum(AssignmentStatus, {
      errorMap: () => ({ message: "Vui lòng chọn trạng thái" }),
    })
    .default(AssignmentStatus.DRAFT),
  rubric: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        description: z.string(),
        points: z.number(),
      })
    )
    .min(1, "Rubric không được để trống"),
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

export type CreateAssignmentInput = z.infer<typeof CreateAssignmentSchema>
