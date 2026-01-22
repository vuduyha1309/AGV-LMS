"use client"

interface AnswerInputProps {
  value: string
  question: string | null
  isTeacherView?: boolean
  onChange: (value: string) => void
}

export function AnswerInput({ value, question, isTeacherView, onChange }: AnswerInputProps) {
  return (
    <div className="space-y-3">
      {question && <p className="font-medium text-gray-900 mb-3">{question}</p>}
      <div>
        <input
          type="text"
          placeholder="Nhập câu trả lời..."
          onChange={(e) => onChange(e.target.value)}
          disabled={isTeacherView}
          value={value}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 ${
            isTeacherView
              ? "border-green-300 bg-green-50 focus:ring-green-500 cursor-not-allowed"
              : "border-gray-300 focus:ring-primary-blue"
          }`}
        />
      </div>
    </div>
  )
}
