import { ASSIGNMENT_STATUS, QUESTION_TYPE } from "@/lib/constants"
import { ASSIGNMENT_VALIDATION_ERRORS } from "@/lib/constants/assignment-validation"
import type { FormData } from "@/lib/types/assignment.types"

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

    if (formData.questions && formData.questions.length > 0) {
      for (const question of formData.questions) {
        if (!question.question || !question.question.trim()) {
          return {
            valid: false,
            message: `Câu hỏi không được để trống (Câu ${question.order || 1})`,
          }
        }

        if (!question.answer) {
          return {
            valid: false,
            message: `Phải có câu trả lời cho câu hỏi (Câu ${question.order || 1})`,
          }
        }

        if (question.content?.type === QUESTION_TYPE.SINGLE_CHOICE) {
          const options = question.content?.options || []
          if (options.length === 0) {
            return {
              valid: false,
              message: `Câu hỏi trắc nghiệm phải có ít nhất 2 lựa chọn (Câu ${
                question.order || 1
              })`,
            }
          }

          const emptyOptions = options.filter((opt) => !opt || !opt.trim())
          if (emptyOptions.length > 0) {
            return {
              valid: false,
              message: `Các lựa chọn không được để trống (Câu ${question.order || 1})`,
            }
          }
        }
      }
    }
  }

  return { valid: true }
}
