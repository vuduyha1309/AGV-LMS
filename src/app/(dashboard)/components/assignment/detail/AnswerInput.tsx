"use client"

import { ExpandableText } from "@/app/(dashboard)/components/assignment/form-input/ExpandableText"

interface AnswerInputProps {
  value: string
  question: string | null
  isTeacherView?: boolean
  correctAnswer?: string
  onChange: (value: string) => void
}

export function AnswerInput({
  value,
  question,
  isTeacherView,
  correctAnswer,
  onChange,
}: AnswerInputProps) {
  const isCorrect = isTeacherView && value === correctAnswer
  const isWrong = isTeacherView && value !== correctAnswer && value

  return (
    <div className="space-y-3">
      {question && (
        <ExpandableText text={question} maxLines={5} className="font-medium text-gray-900" />
      )}
      <label className="block text-sm font-medium mb-2">Đáp án</label>
      <div className="space-y-2">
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
                  : "border-gray-300 focus:ring-primary-blue"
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
        {isTeacherView && correctAnswer && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs font-medium text-blue-700 mb-1">Đáp án đúng:</p>
            <p className="text-sm text-gray-900 font-semibold">{correctAnswer}</p>
          </div>
        )}
      </div>
    </div>
  )
}
