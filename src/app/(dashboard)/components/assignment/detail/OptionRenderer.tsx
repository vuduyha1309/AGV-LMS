"use client"

import { ANSWER_DISPLAY_COLORS } from "@/lib/constants"
import { indexToLetter } from "@/lib/helpers/upload-assignment-files"

interface OptionRendererProps {
  options: unknown[]
  submittedAnswer: unknown
}

const isAnswerSelected = (submittedAnswer: unknown, letter: string): boolean => {
  return submittedAnswer === letter
}

export function OptionRenderer({ options, submittedAnswer }: OptionRendererProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((option, idx) => {
        const letter = indexToLetter(idx)
        const optionStr = String(option)
        const isSelected = isAnswerSelected(submittedAnswer, letter)

        return (
          <div
            key={idx}
            className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${
              isSelected
                ? `${ANSWER_DISPLAY_COLORS.CORRECT_ANSWER.bg} ${ANSWER_DISPLAY_COLORS.CORRECT_ANSWER.border}`
                : "border-gray-200"
            }`}
          >
            <span className="text-sm font-medium text-gray-600 flex-shrink-0">{letter}:</span>
            <span className="text-gray-900 text-sm flex-1">{optionStr}</span>
            {isSelected && (
              <span
                className={`text-xs font-semibold ${ANSWER_DISPLAY_COLORS.CORRECT_ANSWER.text} bg-green-100 px-2 py-0.5 rounded whitespace-nowrap flex-shrink-0`}
              >
                Chọn
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
