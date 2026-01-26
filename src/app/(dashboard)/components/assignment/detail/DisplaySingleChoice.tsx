"use client"

import { indexToLetter } from "@/lib/helpers/upload-assignment-files"

export interface DisplaySingleChoiceProps {
  content: {
    type?: string
    options?: string[]
    body?: string
  } | null
  question: string | null
  questionId?: string
  onAnswerChange?: (answer: unknown) => void
  isTeacherView?: boolean
  correctAnswer?: unknown
  submittedAnswer?: unknown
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
  let options: string[] = []

  if (content && typeof content === "object" && "options" in content) {
    const opts = content.options

    if (Array.isArray(opts)) {
      options = opts.filter((opt): opt is string => typeof opt === "string")
    } else if (typeof opts === "object" && opts !== null) {
      // Convert object to array: { A: "...", B: "..." } => ["...", "...", ...]
      options = Object.values(opts).filter((opt): opt is string => typeof opt === "string")
    }
  }

  const radioName = questionId ? `answer-${questionId}` : "answer"
  const correctAnswerLetter =
    typeof correctAnswer === "object" && correctAnswer !== null && "letter" in correctAnswer
      ? (correctAnswer as { letter: string }).letter
      : correctAnswer
  const submittedAnswerLetter =
    typeof submittedAnswer === "object" && submittedAnswer !== null && "letter" in submittedAnswer
      ? (submittedAnswer as { letter: string }).letter
      : submittedAnswer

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
      {question && <p className="font-medium text-gray-900 mb-3">{question}</p>}
      <div className="space-y-2">
        {options.map((option, idx) => {
          const letter = indexToLetter(idx)
          const isSelected = correctAnswerLetter === letter
          const isSubmitted = isTeacherView && submittedAnswerLetter === letter
          const isCorrect = isTeacherView && isSelected
          const isWrong = isTeacherView && isSubmitted && !isCorrect

          return (
            <label
              key={idx}
              className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all ${
                isTeacherView
                  ? isCorrect
                    ? "bg-green-50 border-green-300"
                    : isWrong
                    ? "bg-red-50 border-red-300"
                    : "border-gray-200"
                  : "border-gray-200 hover:bg-blue-50 hover:border-blue-300"
              }`}
            >
              <input
                type="radio"
                name={radioName}
                value={letter}
                onChange={(e) => onAnswerChange?.({ letter: e.target.value })}
                disabled={isTeacherView}
                checked={isSelected}
                className="w-4 h-4 flex-shrink-0 accent-primary-blue disabled:cursor-not-allowed"
              />
              <span
                className={`font-semibold flex-shrink-0 min-w-fit ${
                  isCorrect ? "text-green-700" : isWrong ? "text-red-700" : "text-blue-700"
                }`}
              >
                {letter}.
              </span>
              <span className="text-gray-900">{option}</span>
              <div className="ml-auto flex items-center gap-2">
                {isSubmitted && (
                  <span className="text-sm font-semibold text-blue-700 bg-blue-100 px-2 py-1 rounded">
                    Sinh viên chọn
                  </span>
                )}
                {isCorrect && (
                  <span className="text-sm font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">
                    Đúng
                  </span>
                )}
              </div>
            </label>
          )
        })}
      </div>
    </div>
  )
}
