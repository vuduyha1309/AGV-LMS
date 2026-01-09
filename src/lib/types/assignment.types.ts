import { QUESTION_TYPE } from "@/lib/constants/options.constants"
export interface BaseQuestion {
  question: string
  answer: string | string[] | null
}

export interface EssayQuestion extends BaseQuestion {
  type: typeof QUESTION_TYPE.ESSAY
  content: string
  answer: null
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: typeof QUESTION_TYPE.MULTIPLE_CHOICE
  content: {
    type: typeof QUESTION_TYPE.MULTIPLE_CHOICE
    options: string[]
    body: string
  }
  answer: string[]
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

export type QuizQuestion = MultipleChoiceQuestion | SingleChoiceQuestion | FillBlankQuestion
export type AssignmentQuestion = EssayQuestion | QuizQuestion
