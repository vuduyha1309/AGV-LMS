"use client"

interface AnswerDisplayProps {
  answer: unknown
}

export function AnswerDisplay({ answer }: AnswerDisplayProps) {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <p className="text-sm font-medium text-blue-900 mb-2">Câu trả lời của bạn:</p>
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
