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
  const getCorrectAnswerDisplay = () => {
    if (selectedQuizType === "multiple-choice" && Array.isArray(correctAnswers)) {
      return correctAnswers
        .map((ans) => String.fromCharCode(65 + quizOptions.indexOf(ans)))
        .join(",")
    } else if (selectedQuizType === "single-choice" && typeof correctAnswers === "string") {
      return String.fromCharCode(65 + quizOptions.indexOf(correctAnswers))
    }
    return ""
  }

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
                {selectedQuizType === "multiple-choice" && (
                  <label className="flex items-center gap-2 cursor-pointer min-w-fit">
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
                    <span className="text-xs text-gray-600 whitespace-nowrap">Đúng</span>
                  </label>
                )}
                {selectedQuizType === "single-choice" && (
                  <label className="flex items-center gap-2 cursor-pointer min-w-fit">
                    <input
                      type="radio"
                      name="correct-answer"
                      checked={correctAnswers === option}
                      onChange={() => onCorrectAnswersChange(option)}
                      className="rounded"
                    />
                    <span className="text-xs text-gray-600 whitespace-nowrap">Đúng</span>
                  </label>
                )}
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

          {(selectedQuizType === "multiple-choice" || selectedQuizType === "single-choice") &&
            getCorrectAnswerDisplay() && (
              <div className="border-t pt-3 bg-white p-3 rounded border">
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Đáp án đúng:</span>{" "}
                  <span className="text-blue-600 font-semibold">{getCorrectAnswerDisplay()}</span>
                </p>
              </div>
            )}
        </div>
      </div>
    </div>
  )
}
