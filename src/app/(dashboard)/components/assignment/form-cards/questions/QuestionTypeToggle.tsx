"use client"

import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { QuestionType } from "@/lib/types/question.types"

interface QuestionTypeToggleProps {
  activeType: QuestionType
  onTypeChange: (type: QuestionType) => void
}

export function QuestionTypeToggle({ activeType, onTypeChange }: QuestionTypeToggleProps) {
  return (
    <div className="inline-flex items-center gap-1 bg-white border border-gray-200 rounded-[24px] w-fit overflow-hidden">
      <button
        onClick={() => onTypeChange(QUESTION_TYPE.SINGLE_CHOICE)}
        className={`px-3 py-1.5 text-sm font-medium transition-all rounded-l-[24px] ${
          activeType === QUESTION_TYPE.SINGLE_CHOICE
            ? "text-white bg-blue-600"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        Trắc nghiệm
      </button>
      <button
        onClick={() => onTypeChange(QUESTION_TYPE.FILL_BLANK)}
        className={`px-3 py-1.5 text-sm font-medium transition-all rounded-r-[24px] ${
          activeType === QUESTION_TYPE.FILL_BLANK
            ? "text-white bg-blue-600"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        Điền chỗ trống
      </button>
    </div>
  )
}
