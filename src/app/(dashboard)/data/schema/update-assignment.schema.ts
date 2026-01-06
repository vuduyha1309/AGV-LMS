import { z } from "zod"

export const UpdateAssignmentSchema = z.object({
  id: z.string().min(1, "Assignment ID is required"),
  title: z.string().min(1, "Tiêu đề không được để trống").optional(),
  courseId: z.string().min(1, "Vui lòng chọn khóa học").optional(),
  instructions: z.string().optional(),
  deadline: z.string().optional(),
})

export type UpdateAssignmentInput = z.infer<typeof UpdateAssignmentSchema>
