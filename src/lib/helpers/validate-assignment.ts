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

    if (formData.maxScore < 1 || formData.maxScore > 100) {
      return { valid: false, message: ASSIGNMENT_VALIDATION_ERRORS.maxScoreInvalid }
    }

    if (!formData.instructions || !formData.instructions.trim()) {
      return { valid: false, message: ASSIGNMENT_VALIDATION_ERRORS.instructionsRequired }
    }

    // Must have at least 1 question
    if (!formData.questions || formData.questions.length === 0) {
      return { valid: false, message: "Bài tập phải có ít nhất 1 câu hỏi" }
    }

    for (let i = 0; i < formData.questions.length; i++) {
      const question = formData.questions[i]
      const questionNumber = question.order || i + 1

      if (!question.question || !question.question.trim()) {
        return {
          valid: false,
          message: `Câu hỏi không được để trống (Câu ${questionNumber})`,
        }
      }

      if (!question.answer) {
        return {
          valid: false,
          message: `Phải có câu trả lời cho câu hỏi (Câu ${questionNumber})`,
        }
      }

      if (question.content?.type === QUESTION_TYPE.SINGLE_CHOICE) {
        const options = question.content?.options || []
        if (options.length < 2) {
          return {
            valid: false,
            message: `Câu hỏi trắc nghiệm phải có ít nhất 2 lựa chọn (Câu ${questionNumber})`,
          }
        }

        const emptyOptions = options.filter((opt) => !opt || !opt.trim())
        if (emptyOptions.length > 0) {
          return {
            valid: false,
            message: `Các lựa chọn không được để trống (Câu ${questionNumber})`,
          }
        }
      }
    }

    // Validate rubric if it exists
    if (formData.rubric && formData.rubric.length > 0) {
      for (let i = 0; i < formData.rubric.length; i++) {
        const rubricItem = formData.rubric[i]
        const itemNumber = i + 1

        if (!rubricItem.title || !rubricItem.title.trim()) {
          return {
            valid: false,
            message: `Tiêu chí đánh giá không được để trống (Tiêu chí ${itemNumber})`,
          }
        }

        if (!rubricItem.description || !rubricItem.description.trim()) {
          return {
            valid: false,
            message: `Mô tả tiêu chí không được để trống (Tiêu chí ${itemNumber})`,
          }
        }

        if (
          rubricItem.points === undefined ||
          rubricItem.points === null ||
          rubricItem.points < 0
        ) {
          return {
            valid: false,
            message: `Điểm tiêu chí không được để trống (Tiêu chí ${itemNumber})`,
          }
        }
      }
    }

    return { valid: true }
  }

  return { valid: true }
}
