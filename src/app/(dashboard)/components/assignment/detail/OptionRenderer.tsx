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
    <>
      {options.map((option, idx) => {
        const letter = indexToLetter(idx)
        const optionStr = String(option)
        const isSelected = isAnswerSelected(submittedAnswer, letter, optionStr)

        return (
          <div
            key={idx}
            className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
              isSelected ? "bg-green-50 border-green-300" : "bg-gray-50 border-gray-200"
            }`}
          >
            <span className="font-semibold text-gray-700">{letter}.</span>
            <span className="text-gray-900">{optionStr}</span>
            {isSelected && (
              <span className="ml-auto text-sm font-medium text-green-600">Bạn chọn</span>
            )}
          </div>
        )
      })}
    </>
  )
}
