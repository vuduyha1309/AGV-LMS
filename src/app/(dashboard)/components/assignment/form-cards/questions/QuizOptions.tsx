"use client"

import { AssignmentInput } from "@/app/(dashboard)/components/assignment/form-input/AssignmentInput"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface QuizOptionsProps {
  selectedQuizType: string
  quizOptions: string[]
  correctAnswers: string | string[]
  onOptionChange: (index: number, value: string) => void
  onAddOption: () => void
  onRemoveOption: (index: number) => void
  onCorrectAnswersChange: (answers: string | string[]) => void
}

export function QuizOptions({
  selectedQuizType,
  quizOptions,
  correctAnswers,
  onOptionChange,
  onAddOption,
  onRemoveOption,
  onCorrectAnswersChange,
}: QuizOptionsProps) {
  return (
    <div className="space-y-4 border-t pt-4">
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold text-sm text-blue-900 mb-4">Nhập câu trả lời</h4>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Các lựa chọn:</label>
            {quizOptions.map((option, index) => (
              <div key={index} className="flex gap-2 items-end mb-2">
                <span className="text-sm font-semibold text-gray-600 min-w-fit w-8">
                  {String.fromCharCode(65 + index)}.
                </span>
                <AssignmentInput
                  placeholder={`Nhập lựa chọn ${String.fromCharCode(65 + index)}`}
                  value={option}
                  onChange={(e) => onOptionChange(index, e.target.value)}
                />
                {quizOptions.length > 2 && (
                  <button
                    onClick={() => onRemoveOption(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                  >
                    <ASSIGNMENT_PAGE_ICONS.X className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={onAddOption}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium mt-2"
            >
              + Thêm lựa chọn
            </button>
          </div>

          <div className="border-t pt-3">
            <label className="block text-sm font-medium text-gray-700 mb-2">Đáp án đúng:</label>
            {selectedQuizType === "multiple-choice" ? (
              <div className="space-y-2 bg-white p-3 rounded border">
                {quizOptions
                  .filter((opt) => opt.trim())
                  .map((option, index) => (
                    <label key={index} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={
                          Array.isArray(correctAnswers) ? correctAnswers.includes(option) : false
                        }
                        onChange={(e) => {
                          const selected = Array.isArray(correctAnswers) ? correctAnswers : []
                          if (e.target.checked) {
                            onCorrectAnswersChange([...selected, option])
                          } else {
                            onCorrectAnswersChange(selected.filter((ans) => ans !== option))
                          }
                        }}
                        className="rounded"
                      />
                      <span className="text-sm text-gray-700">
                        {String.fromCharCode(65 + quizOptions.indexOf(option))}. {option}
                      </span>
                    </label>
                  ))}
              </div>
            ) : (
              <select
                value={String(correctAnswers)}
                onChange={(e) => onCorrectAnswersChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
              >
                <option value="">Chọn đáp án đúng</option>
                {quizOptions
                  .filter((opt) => opt.trim())
                  .map((option) => (
                    <option key={option} value={option}>
                      {String.fromCharCode(65 + quizOptions.indexOf(option))}. {option}
                    </option>
                  ))}
              </select>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
