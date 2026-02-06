import type { SubmissionStatus } from "@prisma/client"
import type { JsonValue } from "@prisma/client/runtime/library"

export interface AnswerType {
  questionId: string
  answer: unknown
}

export type QuestionType = {
  id: string
  question: string | null
  content: JsonValue
  answer: JsonValue
  order: number | null
  shouldRequireFileUpload: boolean
}

export interface AssignmentSubmissionData {
  id?: string // assignment id
  title?: string | null
  description?: string | null
  instructions?: string | null
  duration?: number | null
  maxScore?: number
  courseName?: string
  submission?: {
    id: string
    status?: SubmissionStatus
    score?: number | null
    feedback?: string | null
    submittedAt?: Date
    answers?: unknown[]
  } | null
  rubric?: unknown
  tags?: string[]
  attachments?: unknown[]
  questions?: QuestionType[]
}
