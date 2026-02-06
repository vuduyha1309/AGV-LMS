"use client"

import { ExpandableText } from "@/app/(dashboard)/components/assignment/form-input/ExpandableText"
import { ANSWER_DISPLAY_COLORS, ASSIGNMENT_PAGE_ICONS, ASSIGNMENT_PATTERNS } from "@/lib/constants"
import { extractAnswerValue, extractOptions } from "@/lib/helpers/assignment.helpers"
import { indexToLetter, letterToIndex } from "@/lib/helpers/upload-assignment-files"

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
      {question && <ExpandableText text={question} className="font-medium text-gray-900" />}
      {!isTeacherView && (
        <label className="block text-sm font-semibold text-gray-700">Lựa chọn</label>
      )}
      <div className="grid grid-cols-2 gap-2">
        {options.map((option, idx) => {
          const isSubmitted = isTeacherView && submittedAnswerIndex === idx

          return (
            <label
              key={idx}
              className={`flex items-center gap-2 p-2 rounded-lg ${
                isTeacherView
                  ? "border border-gray-200"
                  : `border border-gray-200 ${ANSWER_DISPLAY_COLORS.HOVER_STATE.bg} ${ANSWER_DISPLAY_COLORS.HOVER_STATE.border} cursor-pointer transition-all`
              }`}
            >
              {!isTeacherView && (
                <input
                  type="radio"
                  name={radioName}
                  value={indexToLetter(idx)}
                  onChange={(e) => onAnswerChange?.(e.target.value)}
                  disabled={isTeacherView}
                  checked={submittedAnswerIndex === idx}
                  className="flex-shrink-0 w-4 h-4 accent-blue-500 disabled:cursor-not-allowed"
                />
              )}
              <span className="text-sm font-medium text-gray-600 flex-shrink-0">
                {indexToLetter(idx)}:
              </span>
              <span className="text-gray-900 text-sm flex-1">{option}</span>
              <div className="flex items-center gap-1 flex-shrink-0">
                {isSubmitted && (
                  <span
                    className={`text-xs font-semibold ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.badge} px-2 py-0.5 rounded whitespace-nowrap`}
                  >
                    Sinh viên chọn
                  </span>
                )}
              </div>
            </label>
          )
        })}
      </div>

      {/* Show correct answer for teacher view */}
      {isTeacherView && correctAnswerIndex !== null && (
        <div className={`pl-4 border-l-2 ${ANSWER_DISPLAY_COLORS.CORRECT_ANSWER.border}`}>
          <p className="text-sm text-gray-700">
            <span
              className={`font-semibold flex items-center gap-1 ${ANSWER_DISPLAY_COLORS.CORRECT_ANSWER.text}`}
            >
              <ASSIGNMENT_PAGE_ICONS.CHECK
                className={`w-4 h-4 ${ANSWER_DISPLAY_COLORS.CORRECT_ANSWER.icon}`}
              />{" "}
              Đáp án đúng: {indexToLetter(correctAnswerIndex)}: {options[correctAnswerIndex]}
            </span>
          </p>
        </div>
      )}
    </div>
  )
}
