import { QUESTION_TYPE } from "@/lib/constants/options.constants"
export interface BaseQuestion {
  question: string
  answer: string | string[] | null
}

export interface SingleChoiceQuestion extends BaseQuestion {
  type: typeof QUESTION_TYPE.SINGLE_CHOICE
  content: {
    type: typeof QUESTION_TYPE.SINGLE_CHOICE
    options: string[]
    body: string
  }
  answer: string
}

export interface FillBlankQuestion extends BaseQuestion {
  type: typeof QUESTION_TYPE.FILL_BLANK
  content: string
  answer: string
}

export type QuizQuestion = SingleChoiceQuestion | FillBlankQuestion
export type AssignmentQuestion = QuizQuestion
