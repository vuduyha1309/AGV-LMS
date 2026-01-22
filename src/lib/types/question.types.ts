import { QUESTION_TYPE } from "@/lib/constants"
import { Prisma } from "db"

export interface SingleChoiceAnswer {
  value: string
  index: number
}

export interface FillBlankAnswer {
  text: string
}

export interface DbQuestion {
  id: string
  question: string | null
  content: Prisma.JsonValue
  answer: Prisma.JsonValue
}

export type QuestionAnswer =
  | SingleChoiceAnswer
  | FillBlankAnswer
  | Record<string, unknown>
  | null
  | undefined

export function isSingleChoiceAnswer(answer: unknown): answer is SingleChoiceAnswer {
  return (
    typeof answer === "object" &&
    answer !== null &&
    "value" in answer &&
    "index" in answer &&
    typeof (answer as SingleChoiceAnswer).value === "string" &&
    typeof (answer as SingleChoiceAnswer).index === "number"
  )
}

export function isFillBlankAnswer(answer: unknown): answer is FillBlankAnswer {
  return (
    typeof answer === "object" &&
    answer !== null &&
    "text" in answer &&
    typeof (answer as FillBlankAnswer).text === "string"
  )
}
export type QuestionType = (typeof QUESTION_TYPE)[keyof typeof QUESTION_TYPE]
export interface Question {
  id: string
  question: string | null
  content: unknown
  answer: unknown
  shouldRequireFileUpload?: boolean
}
