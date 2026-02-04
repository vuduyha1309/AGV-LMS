"use client"

import { ANSWER_DISPLAY_COLORS } from "@/lib/constants/assignment.constants"

interface AnswerDisplayProps {
  answer: unknown
}

export function AnswerDisplay({ answer }: AnswerDisplayProps) {
  return (
    <div
      className={`${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.bg} border ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.border} rounded-lg p-4`}
    >
      <p className={`text-sm font-medium ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.text} mb-2`}>
        Câu trả lời của bạn:
      </p>
      {answer ? (
        <p className="text-gray-900">
          {typeof answer === "string" ? answer : JSON.stringify(answer)}
        </p>
      ) : (
        <p className="text-gray-500 italic">Chưa trả lời</p>
      )}
    </div>
  )
}
