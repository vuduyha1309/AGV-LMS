import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import type {
  AssignmentQuestion,
  FillBlankQuestion,
  SingleChoiceQuestion,
} from "@/lib/types/assignment.types"
import { AssignmentType } from "@prisma/client"
import { useState } from "react"

export function useQuestionForm(assignmentType?: AssignmentType) {
  const [questionText, setQuestionText] = useState("")
  const [contentText, setContentText] = useState("")
  const [fillBlankAnswer, setFillBlankAnswer] = useState("")

  const resetForm = () => {
    setQuestionText("")
    setContentText("")
    setFillBlankAnswer("")
  }

  const isFormValid =
    assignmentType === AssignmentType.FILL_IN_BLANK
      ? questionText.trim().length > 0 && fillBlankAnswer.trim().length > 0
      : questionText.trim().length > 0 || contentText.trim().length > 0

  const buildQuestion = (
    selectedQuizType: string,
    quizOptions: string[],
    correctAnswers: string | string[]
  ): AssignmentQuestion | null => {
    const isFillInBlank = assignmentType === AssignmentType.FILL_IN_BLANK
    const isQuiz = assignmentType === AssignmentType.QUIZ

    switch (true) {
      case isFillInBlank:
        return {
          type: QUESTION_TYPE.FILL_BLANK,
          question: questionText,
          content: contentText,
          answer: fillBlankAnswer,
        } as FillBlankQuestion

      case isQuiz:
        return {
          type: QUESTION_TYPE.SINGLE_CHOICE,
          question: questionText,
          content: {
            type: QUESTION_TYPE.SINGLE_CHOICE,
            options: quizOptions.filter((opt) => opt.trim()),
            body: contentText,
          },
          answer: String(correctAnswers),
        } as SingleChoiceQuestion

      default:
        return null
    }
  }

  return {
    questionText,
    setQuestionText,
    contentText,
    setContentText,
    fillBlankAnswer,
    setFillBlankAnswer,
    resetForm,
    isFormValid,
    buildQuestion,
  }
}
