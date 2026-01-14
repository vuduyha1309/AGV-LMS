import type { FormData } from "@/lib/types/assignment.types"
import { ASSIGNMENT_STATUS } from "@/lib/constants"
import { ASSIGNMENT_VALIDATION_ERRORS } from "@/lib/constants/assignment-validation"

export interface ValidationError {
  valid: boolean
  message?: string
}

export function validateAssignmentForPublish(formData: FormData | null): ValidationError {
  if (!formData) {
    return { valid: false, message: "Form data không tồn tại" }
  }

  if (formData.assignmentStatus === ASSIGNMENT_STATUS.PUBLISHED) {
    if (!formData.title || !formData.title.trim()) {
      return { valid: false, message: ASSIGNMENT_VALIDATION_ERRORS.titleRequired }
    }

    if (!formData.duration || formData.duration <= 0) {
      return { valid: false, message: ASSIGNMENT_VALIDATION_ERRORS.durationRequired }
    }

    if (!formData.maxScore || formData.maxScore <= 0) {
      return { valid: false, message: ASSIGNMENT_VALIDATION_ERRORS.maxScoreRequired }
    }

    if (!formData.instructions || !formData.instructions.trim()) {
      return { valid: false, message: ASSIGNMENT_VALIDATION_ERRORS.instructionsRequired }
    }
  }

  return { valid: true }
}
