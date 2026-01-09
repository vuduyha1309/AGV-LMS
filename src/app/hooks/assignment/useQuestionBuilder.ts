import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import type {
  AssignmentQuestion,
  EssayQuestion,
  FillBlankQuestion,
  MultipleChoiceQuestion,
  SingleChoiceQuestion,
} from "@/lib/types/assignment.types"
import { AssignmentType } from "@prisma/client"

export function useQuestionBuilder(
  assignmentType: AssignmentType,
  selectedQuizType: string,
  questionText: string,
  contentText: string,
  quizOptions: string[],
  correctAnswers: string | string[],
  fillBlankAnswer: string
) {
  const isEssay = assignmentType === AssignmentType.ESSAY
  const isQuiz = assignmentType === AssignmentType.QUIZ

  const buildQuestion = (): AssignmentQuestion | null => {
    switch (true) {
      case isEssay:
        return {
          type: QUESTION_TYPE.ESSAY,
          question: questionText,
          content: contentText,
          answer: null,
        } as EssayQuestion

      case selectedQuizType === QUESTION_TYPE.FILL_BLANK:
        return {
          type: QUESTION_TYPE.FILL_BLANK,
          question: questionText,
          content: contentText,
          answer: fillBlankAnswer,
        } as FillBlankQuestion

      case selectedQuizType === QUESTION_TYPE.MULTIPLE_CHOICE:
        return {
          type: QUESTION_TYPE.MULTIPLE_CHOICE,
          question: questionText,
          content: {
            type: QUESTION_TYPE.MULTIPLE_CHOICE,
            options: quizOptions.filter((opt) => opt.trim()),
            body: contentText,
          },
          answer: Array.isArray(correctAnswers) ? correctAnswers : [correctAnswers],
        } as MultipleChoiceQuestion

      case selectedQuizType === QUESTION_TYPE.SINGLE_CHOICE:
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
    isEssay,
    isQuiz,
    buildQuestion,
  }
}
