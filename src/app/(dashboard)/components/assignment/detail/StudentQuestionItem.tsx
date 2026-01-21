"use client"

import {
  DisplayFillBlank,
  DisplaySingleChoice,
} from "@/app/(dashboard)/components/assignment/detail/DisplayQuestion"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"

interface Question {
  id: string
  question: string | null
  content: unknown
  answer: unknown
  shouldRequireFileUpload?: boolean
}

interface DisplayQuestionProps {
  content: {
    type?: string
    options?: string[]
    body?: string
  } | null
  question: string | null
}

interface StudentQuestionItemProps {
  question: Question
  index: number
  onAnswerChange: (questionId: string, answer: unknown) => void
  onFileChange: (questionId: string, files: File[]) => void
  submittedAnswer?: unknown
}

export function StudentQuestionItem({
  question,
  index,
  onAnswerChange,
  onFileChange,
  submittedAnswer,
}: StudentQuestionItemProps) {
  const getQuestionType = (content: unknown): string | null => {
    if (typeof content === "object" && content !== null && "type" in content) {
      return (content as { type?: string }).type || null
    }
    return null
  }

  const questionType = getQuestionType(question.content)
  const contentObj = typeof question.content === "object" ? question.content : null

  return (
    <div className="p-5 border border-gray-200 rounded-lg bg-white space-y-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary-blue text-white rounded-full text-sm font-bold">
          {index + 1}
        </span>
        <div className="flex-1 w-full">
          {questionType === QUESTION_TYPE.SINGLE_CHOICE ? (
            <DisplaySingleChoice
              content={contentObj as DisplayQuestionProps["content"]}
              question={question.question}
              questionId={question.id}
              onAnswerChange={(answer) => onAnswerChange(question.id, answer)}
              correctAnswer={submittedAnswer}
            />
          ) : questionType === QUESTION_TYPE.FILL_BLANK ? (
            <DisplayFillBlank
              content={contentObj as DisplayQuestionProps["content"]}
              question={question.question}
              questionId={question.id}
              onAnswerChange={(answer) => onAnswerChange(question.id, answer)}
              onFileChange={(files) => onFileChange(question.id, files)}
              shouldRequireFileUpload={question.shouldRequireFileUpload}
              correctAnswer={submittedAnswer}
            />
          ) : (
            <div>
              {question.question && (
                <p className="font-medium text-gray-900">{question.question}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
