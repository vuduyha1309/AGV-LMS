import type { FormData, RubricItem } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { AssignmentStatus } from "@prisma/client"

export function validateAssignment(formData: FormData, rubricItems: RubricItem[]): string | null {
  if (!formData.title.trim()) return "Tiêu đề không được để trống"
  if (formData.assignmentStatus === AssignmentStatus.PUBLISHED) {
    if (!formData.description?.trim()) return "Mô tả không được để trống khi công khai"
    if (!formData.instructions?.trim()) return "Hướng dẫn không được để trống khi công khai"
    if (!formData.duration || formData.duration <= 0)
      return "Thời lượng phải lớn hơn 0 khi công khai"
    if (!formData.maxScore || formData.maxScore <= 0)
      return "Điểm tối đa phải lớn hơn 0 khi công khai"
    if (!formData.assignmentType) return "Loại bài tập không được để trống khi công khai"
    if (!formData.tags || formData.tags.length === 0)
      return "Phải thêm ít nhất một tag khi công khai"
    if (rubricItems.length === 0) return "Phải thêm ít nhất một tiêu chí đánh giá khi công khai"
    if (!formData.questions || formData.questions.length === 0)
      return "Phải thêm ít nhất một câu hỏi khi công khai"
  }

  return null
}
