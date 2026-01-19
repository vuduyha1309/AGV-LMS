"use client"

interface DisplayQuestionProps {
  content: {
    type?: string
    options?: string[]
    body?: string
  } | null
  question: string | null
  questionId?: string
  onAnswerChange?: (answer: unknown) => void
}

export function DisplaySingleChoice({
  content,
  question,
  questionId,
  onAnswerChange,
}: DisplayQuestionProps) {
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
        {options.map((option, idx) => (
          <label
            key={idx}
            className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all"
          >
            <input
              type="radio"
              name={radioName}
              value={option}
              onChange={(e) => onAnswerChange?.(e.target.value)}
              className="w-4 h-4 flex-shrink-0 accent-primary-blue"
            />
            <span className="font-semibold text-blue-700 flex-shrink-0 min-w-fit">
              {String.fromCharCode(65 + idx)}.
            </span>
            <span className="text-gray-900">{option}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

export function DisplayFillBlank({ question, onAnswerChange }: DisplayQuestionProps) {
  return (
    <div className="space-y-3">
      {question && <p className="font-medium text-gray-900 mb-3">{question}</p>}
      <div>
        <input
          type="text"
          placeholder="Nhập câu trả lời..."
          onChange={(e) => onAnswerChange?.(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all text-gray-900 placeholder-gray-400"
        />
      </div>
    </div>
  )
}
