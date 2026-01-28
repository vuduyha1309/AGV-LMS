"use client"

import { ExpandableText } from "@/app/(dashboard)/components/assignment/form-input/ExpandableText"
import { ASSIGNMENT_PATTERNS } from "@/lib/constants"
import { extractAnswerValue, extractOptions } from "@/lib/helpers/assignment.helpers"
import { indexToLetter, letterToIndex } from "@/lib/helpers/upload-assignment-files"
import { Check } from "lucide-react"

export interface DisplaySingleChoiceContent {
  type?: string
  options?: string[] | Record<string, string>
}

export interface DisplaySingleChoiceProps {
  content: DisplaySingleChoiceContent | null
  question: string | null
  questionId?: string
  onAnswerChange?: (answer: unknown) => void
  isTeacherView?: boolean
  correctAnswer?: unknown
  submittedAnswer?: unknown
}

export interface AnswerValue {
  value: string
}
export function DisplaySingleChoice({
  content,
  question,
  questionId,
  onAnswerChange,
  isTeacherView,
  correctAnswer,
  submittedAnswer,
}: DisplaySingleChoiceProps) {
  const options = extractOptions(content)
  const radioName = questionId ? `answer-${questionId}` : "answer"
  const correctAnswerValue = extractAnswerValue(correctAnswer)
  const submittedAnswerValue = extractAnswerValue(submittedAnswer)

  // Convert letter-based answers (A, B, C, D) to option index for comparison
  const getOptionIndex = (answer: string | null): number | null => {
    if (!answer) return null
    // If answer is just a letter (A, B, C, D), convert to index
    if (ASSIGNMENT_PATTERNS.SINGLE_CHOICE_LETTER.test(answer)) {
      return letterToIndex(answer)
    }
    // Otherwise find index in options array (for backwards compatibility)
    return options.indexOf(answer)
  }

  const correctAnswerIndex = getOptionIndex(correctAnswerValue)
  const submittedAnswerIndex = getOptionIndex(submittedAnswerValue)

  if (options.length === 0) {
    return (
      <div className="space-y-3">
        {question && <p className="font-medium text-gray-900 mb-3">{question}</p>}
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-900">
            <span className="font-semibold"> Chưa có tùy chọn:</span> Câu hỏi này chưa có các lựa
            chọn. Vui lòng liên hệ giáo viên.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {question && (
        <ExpandableText text={question} maxLines={5} className="font-medium text-gray-900" />
      )}
      <div className="grid grid-cols-2 gap-2">
        {options.map((option, idx) => {
          const isSelected = correctAnswerIndex === idx
          const isSubmitted = isTeacherView && submittedAnswerIndex === idx
          const isCorrect = isTeacherView && isSelected
          const isWrong = isTeacherView && isSubmitted && !isCorrect

          return (
            <label
              key={idx}
              className={`flex flex-col gap-2 p-2 border rounded-lg cursor-pointer transition-all ${
                isTeacherView
                  ? isCorrect
                    ? "bg-green-50 border-green-300"
                    : isWrong
                    ? "bg-red-50 border-red-300"
                    : "border-gray-200"
                  : "border-gray-200 hover:bg-blue-50 hover:border-blue-300"
              }`}
            >
              <div className="flex items-start gap-2">
                <input
                  type="radio"
                  name={radioName}
                  value={option}
                  onChange={(e) => onAnswerChange?.(e.target.value)}
                  disabled={isTeacherView}
                  checked={isSelected}
                  className="w-4 h-4 flex-shrink-0 mt-0.5 accent-primary-blue disabled:cursor-not-allowed"
                />
                <span
                  className={`font-semibold flex-shrink-0 ${
                    isCorrect ? "text-green-700" : isWrong ? "text-red-700" : "text-blue-700"
                  }`}
                >
                  {indexToLetter(idx)}.
                </span>
                <span className="text-gray-900 text-sm flex-1">{option}</span>
                <div className="flex items-center gap-1 pl-6">
                  {isSubmitted && (
                    <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-0.5 rounded whitespace-nowrap">
                      Chọn
                    </span>
                  )}
                  {isCorrect && (
                    <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded">
                      <Check className="w-3.5 h-3.5 inline-block mr-1" />
                    </span>
                  )}
                </div>
              </div>
            </label>
          )
        })}
      </div>
    </div>
  )
}
