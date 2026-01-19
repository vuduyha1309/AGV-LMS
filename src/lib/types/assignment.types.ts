import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import type { QuestionAnswer, QuestionType } from "@/lib/types/question.types"
import { AssignmentStatus } from "@prisma/client"

export interface BaseQuizQuestion {
  id?: string
  question: string
  answer: string | string[] | null
  order?: number
  shouldRequireFileUpload?: boolean
  content: {
    type: typeof QUESTION_TYPE.SINGLE_CHOICE | typeof QUESTION_TYPE.FILL_BLANK
    options: string[]
    body: string
  }
}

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
  questions?: BaseQuizQuestion[]
  assignmentType?: string
  canSubmitLate?: boolean
  shouldShuffleQuestions?: boolean
  rubric?: RubricItem[]
}

export interface AssignmentFileInput {
  fileName: string
  objectKey: string
  fileSize: number
  fileType: string
}
