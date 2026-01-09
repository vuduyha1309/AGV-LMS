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
    if (isEssay) {
      const essayQuestion: EssayQuestion = {
        type: QUESTION_TYPE.ESSAY,
        question: questionText,
        content: contentText,
        answer: null,
      }
      return essayQuestion
    } else if (isQuiz) {
      if (selectedQuizType === QUESTION_TYPE.FILL_BLANK) {
        const fillBlankQuestion: FillBlankQuestion = {
          type: QUESTION_TYPE.FILL_BLANK,
          question: questionText,
          content: contentText,
          answer: fillBlankAnswer,
        }
        return fillBlankQuestion
      } else if (selectedQuizType === QUESTION_TYPE.MULTIPLE_CHOICE) {
        const multipleChoiceQuestion: MultipleChoiceQuestion = {
          type: QUESTION_TYPE.MULTIPLE_CHOICE,
          question: questionText,
          content: {
            type: QUESTION_TYPE.MULTIPLE_CHOICE,
            options: quizOptions.filter((opt) => opt.trim()),
            body: contentText,
          },
          answer: Array.isArray(correctAnswers) ? correctAnswers : [correctAnswers],
        }
        return multipleChoiceQuestion
      } else if (selectedQuizType === QUESTION_TYPE.SINGLE_CHOICE) {
        const singleChoiceQuestion: SingleChoiceQuestion = {
          type: QUESTION_TYPE.SINGLE_CHOICE,
          question: questionText,
          content: {
            type: QUESTION_TYPE.SINGLE_CHOICE,
            options: quizOptions.filter((opt) => opt.trim()),
            body: contentText,
          },
          answer: String(correctAnswers),
        }
        return singleChoiceQuestion
      }
    }
    return null
  }

  return {
    isEssay,
    isQuiz,
    buildQuestion,
  }
}
