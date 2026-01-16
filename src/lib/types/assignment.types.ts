import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import type { QuestionAnswer, QuestionType } from "@/lib/types/question.types"
import { AssignmentStatus } from "@prisma/client"

export interface BaseQuestion {
  id?: string
  question: string
  answer: string | string[] | null
}

export interface SingleChoiceQuestion extends BaseQuestion {
  id?: string
  type: typeof QUESTION_TYPE.SINGLE_CHOICE
  content: {
    type: typeof QUESTION_TYPE.SINGLE_CHOICE
    options: string[]
    body: string
  }
  answer: string
}

export interface FillBlankQuestion extends BaseQuestion {
  id?: string
  type: typeof QUESTION_TYPE.FILL_BLANK
  content: string
  answer: string
}

export type QuizQuestion = SingleChoiceQuestion | FillBlankQuestion
export type AssignmentQuestion = QuizQuestion

export interface QuestionContent {
  type: QuestionType
  options?: string[]
  body?: string
}

export interface Question {
  id?: string
  question: string
  content?: QuestionContent
  answer?: QuestionAnswer
}

export interface RubricItem {
  id: string
  title: string
  description: string
  points: number
}

export interface FormData {
  title: string
  description?: string
  instructions?: string
  duration?: number
  maxScore: number
  assignmentStatus: AssignmentStatus
  tags?: string[]
  questions?: AssignmentQuestion[]
  assignmentType?: string
  canSubmitLate?: boolean
  shouldRequireFileUpload?: boolean
  rubric?: RubricItem[]
}

export interface AssignmentFileInput {
  fileName: string
  objectKey: string
  fileSize: number
  fileType: string
}
