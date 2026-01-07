import type { FormData, RubricItem } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { ASSIGNMENT_VALIDATION_ERRORS } from "@/lib/constants/assignment-validation"

export function validateAssignment(formData: FormData, rubricItems: RubricItem[]): string | null {
  if (!formData.title.trim()) return ASSIGNMENT_VALIDATION_ERRORS.title
  if (!formData.description?.trim()) return ASSIGNMENT_VALIDATION_ERRORS.description
  if (!formData.courseId) return ASSIGNMENT_VALIDATION_ERRORS.courseId
  if (formData.assignmentType === null) return ASSIGNMENT_VALIDATION_ERRORS.assignmentType
  if (!formData.assignmentStatus) return ASSIGNMENT_VALIDATION_ERRORS.assignmentStatus
  if (!formData.deadline) return ASSIGNMENT_VALIDATION_ERRORS.deadline
  if (!formData.instructions?.trim()) return ASSIGNMENT_VALIDATION_ERRORS.instructions
  if (formData.maxScore <= 0) return ASSIGNMENT_VALIDATION_ERRORS.maxScore
  if (rubricItems.length === 0) return "Rubric không được để trống"
  return null
}
