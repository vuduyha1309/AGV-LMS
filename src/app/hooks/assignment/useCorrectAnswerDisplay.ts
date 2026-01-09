import { QUESTION_TYPE } from "@/lib/constants"

export function useCorrectAnswerDisplay(
  selectedQuizType: string,
  correctAnswers: string | string[],
  quizOptions: string[]
) {
  const getCorrectAnswerDisplay = () => {
    if (selectedQuizType === QUESTION_TYPE.MULTIPLE_CHOICE && Array.isArray(correctAnswers)) {
      return correctAnswers
        .map((ans) => String.fromCharCode(65 + quizOptions.indexOf(ans)))
        .join(",")
    } else if (
      selectedQuizType === QUESTION_TYPE.SINGLE_CHOICE &&
      typeof correctAnswers === "string"
    ) {
      return String.fromCharCode(65 + quizOptions.indexOf(correctAnswers))
    }
    return ""
  }

  return getCorrectAnswerDisplay()
}
