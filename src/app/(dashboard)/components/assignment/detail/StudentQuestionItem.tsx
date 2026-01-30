"use client"

import {
  DisplayFillBlank,
  DisplaySingleChoice,
} from "@/app/(dashboard)/components/assignment/detail"
import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { ExpandableText } from "@/app/(dashboard)/components/assignment/form-input/ExpandableText"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { Question } from "@/lib/types/question.types"
import { useState } from "react"

interface DisplayQuestionProps {
  content: {
    type?: string
    options?: string[]
  } | null
  question: string | null
}

interface StudentQuestionItemProps {
  question: Question
  index: number
  onAnswerChange: (questionId: string, answer: unknown) => void
  onFileChange: (questionId: string, files: File[]) => void
  submittedAnswer?: unknown
  onValidationError?: (message: string) => void
}

export function StudentQuestionItem({
  question,
  index,
  onAnswerChange,
  onFileChange,
  submittedAnswer,
  onValidationError,
}: StudentQuestionItemProps) {
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleValidationError = (message: string) => {
    setErrorMessage(message)
    setShowErrorDialog(true)
    onValidationError?.(message)
  }

  const getQuestionType = (content: unknown): string | null => {
    if (typeof content === "object" && content !== null && "type" in content) {
      return (content as { type?: string }).type || null
    }
    return null
  }

  const questionType = getQuestionType(question.content)
  const contentObj = typeof question.content === "object" ? question.content : null

  return (
    <div className="p-4 border rounded-[22px] bg-white space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center border-2 border-gray-400 rounded-full text-sm font-semibold text-gray-700">
          {index}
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
              question={question.question}
              onAnswerChange={(answer) => onAnswerChange(question.id, answer)}
              onFileChange={(files) => onFileChange(question.id, files)}
              shouldRequireFileUpload={question.shouldRequireFileUpload}
              correctAnswer={submittedAnswer}
              onValidationError={handleValidationError}
            />
          ) : (
            <div>
              {question.question && (
                <ExpandableText text={question.question} className="font-medium text-gray-900" />
              )}
            </div>
          )}
        </div>
      </div>
      <ErrorDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        message={errorMessage}
      />
    </div>
  )
}
