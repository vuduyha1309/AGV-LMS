"use client"

import { ExpandableText } from "@/app/(dashboard)/components/assignment/form-input/ExpandableText"
import { ANSWER_DISPLAY_COLORS, ASSIGNMENT_PAGE_ICONS, LINK_COLORS } from "@/lib/constants"
import { useExpandableAnswer } from "@/lib/hooks/assignment/useExpandableAnswer"

interface AnswerInputProps {
  value: string
  question: string | null
  isTeacherView?: boolean
  correctAnswer?: string
  submittedAnswer?: unknown
  onChange: (value: string) => void
  showInputField?: boolean
}

export function AnswerInput({
  value,
  question,
  isTeacherView,
  correctAnswer,
  submittedAnswer,
  onChange,
}: AnswerInputProps) {
  const isCorrect = !isTeacherView && value === correctAnswer
  const isWrong = !isTeacherView && value !== correctAnswer && value

  const { visibleText, hasMore, loadMore } = useExpandableAnswer(value, { charsPerPage: 1000 })

  return (
    <div className="space-y-3">
      {question && <ExpandableText text={question} className="font-medium text-gray-900" />}
      {!isTeacherView && <label className="block text-sm font-medium mb-2">Đáp án</label>}
      <div className="space-y-2">
        {!isTeacherView && (
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Nhập câu trả lời..."
                onChange={(e) => onChange(e.target.value)}
                disabled={isTeacherView}
                value={value}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 ${
                  isTeacherView
                    ? isCorrect
                      ? "border-green-300 bg-green-50 focus:ring-green-500 cursor-not-allowed"
                      : isWrong
                      ? "border-red-300 bg-red-50 focus:ring-red-500 cursor-not-allowed"
                      : "border-gray-300 bg-gray-50 focus:ring-gray-500 cursor-not-allowed"
                    : "border-gray-300 focus:ring-primary"
                }`}
              />
            </div>
            {isTeacherView && (isCorrect || isWrong) && (
              <span
                className={`text-sm font-semibold px-3 py-2 rounded whitespace-nowrap ${
                  isCorrect ? "text-green-700 bg-green-100" : "text-red-700 bg-red-100"
                }`}
              >
                {isCorrect ? "Đúng" : "Sai"}
              </span>
            )}
          </div>
        )}
        {isTeacherView && value && !!submittedAnswer && (
          <div
            className={`p-3 ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.bg} border ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.border} rounded-lg`}
          >
            <p
              className={`text-xs font-medium ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.text} mb-2`}
            >
              Câu trả lời của sinh viên:
            </p>
            <div className="space-y-2">
              <p className="text-sm text-gray-900 whitespace-pre-wrap">{visibleText}</p>
              {hasMore && (
                <button
                  onClick={loadMore}
                  className={`inline-flex items-center gap-1 text-sm font-medium ${LINK_COLORS.PRIMARY} transition-colors`}
                >
                  <ASSIGNMENT_PAGE_ICONS.CHEVRON_DOWN className="h-4 w-4" />
                  Xem thêm
                </button>
              )}
            </div>
          </div>
        )}
        {isTeacherView && correctAnswer && (
          <div
            className={`p-3 ${ANSWER_DISPLAY_COLORS.CORRECT_ANSWER.bg} border ${ANSWER_DISPLAY_COLORS.CORRECT_ANSWER.border} rounded-lg`}
          >
            <p className={`text-xs font-medium ${ANSWER_DISPLAY_COLORS.CORRECT_ANSWER.text} mb-1`}>
              Gợi ý chấm bài:
            </p>
            <p className="text-sm text-gray-900 font-semibold">{correctAnswer}</p>
          </div>
        )}
      </div>
    </div>
  )
}
