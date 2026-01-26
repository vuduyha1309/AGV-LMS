"use client"

import {
  DisplayFillBlank,
  DisplaySingleChoice,
} from "@/app/(dashboard)/components/assignment/detail"
import { ExpandableText } from "@/app/(dashboard)/components/assignment/form-input/ExpandableText"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"

interface Question {
  id: string
  question: string | null
  content: unknown
  answer: unknown
  shouldRequireFileUpload?: boolean
}

interface QuestionCardProps {
  question: Question
  questionNumber: number
}

const getQuestionType = (content: unknown): string | null => {
  if (typeof content === "object" && content !== null && "type" in content) {
    return (content as { type?: string }).type || null
  }
  return null
}

export function QuestionCard({ question, questionNumber }: QuestionCardProps) {
  const questionType = getQuestionType(question.content)
  const contentObj = typeof question.content === "object" ? question.content : null

  return (
    <div className="p-5 border border-gray-200 rounded-lg bg-white space-y-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary-blue text-white rounded-full text-sm font-bold">
          {questionNumber}
        </span>
        <div className="flex-1 w-full">
          {questionType === QUESTION_TYPE.SINGLE_CHOICE ? (
            <DisplaySingleChoice
              content={
                contentObj as {
                  type?: string
                  options?: string[]
                  body?: string
                }
              }
              question={question.question}
              questionId={question.id}
              isTeacherView={true}
              correctAnswer={question.answer}
            />
          ) : questionType === QUESTION_TYPE.FILL_BLANK ? (
            <div className="space-y-3">
              <DisplayFillBlank
                question={question.question}
                isTeacherView={true}
                correctAnswer={question.answer}
                shouldRequireFileUpload={question.shouldRequireFileUpload}
              />
            </div>
          ) : (
            <div>
              {question.question && (
                <ExpandableText
                  text={question.question}
                  maxLines={5}
                  className="font-medium text-gray-900"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
