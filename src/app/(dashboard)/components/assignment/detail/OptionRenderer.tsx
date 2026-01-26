"use client"

import { indexToLetter } from "@/lib/helpers/upload-assignment-files"

interface OptionRendererProps {
  options: unknown[]
  submittedAnswer: unknown
}

const isAnswerSelected = (submittedAnswer: unknown, letter: string, optionStr: string): boolean => {
  return submittedAnswer === letter || submittedAnswer === optionStr
}

export function OptionRenderer({ options, submittedAnswer }: OptionRendererProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((option, idx) => {
        const letter = indexToLetter(idx)
        const optionStr = String(option)
        const isSelected = isAnswerSelected(submittedAnswer, letter, optionStr)

        return (
          <div
            key={idx}
            className={`flex flex-col gap-2 p-2 rounded-lg border transition-all ${
              isSelected ? "bg-green-50 border-green-300" : "bg-gray-50 border-gray-200"
            }`}
          >
            <div className="flex items-start gap-2">
              <span className="font-semibold text-gray-700 flex-shrink-0">{letter}.</span>
              <span className="text-gray-900 text-sm flex-1">{optionStr}</span>
            </div>
            {isSelected && (
              <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded w-fit">
                Chọn
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
