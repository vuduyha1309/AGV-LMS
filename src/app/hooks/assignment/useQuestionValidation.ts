import { AssignmentType } from "@prisma/client"

export function useQuestionValidation(
  assignmentType: AssignmentType,
  contentText: string,
  quizOptions: string[],
  correctAnswers: string | string[] | null | undefined,
  isFormValid: boolean
): boolean {
  if (assignmentType === AssignmentType.QUIZ) {
    const hasContent = contentText.trim().length > 0
    const hasAllOptions = quizOptions.every((opt) => opt.trim().length > 0)
    const hasCorrectAnswer =
      correctAnswers !== null &&
      correctAnswers !== undefined &&
      (typeof correctAnswers === "string"
        ? correctAnswers.trim().length > 0
        : Array.isArray(correctAnswers) && correctAnswers.length > 0)
    return hasContent && hasAllOptions && hasCorrectAnswer
  }
  return isFormValid
}
