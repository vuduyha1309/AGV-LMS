"use client"

interface AnswerDisplayProps {
  answer: unknown
}

export function AnswerDisplay({ answer }: AnswerDisplayProps) {
  let displayAnswer = ""

  if (answer) {
    if (typeof answer === "object" && "letter" in answer) {
      displayAnswer = (answer as { letter: string }).letter
    } else if (typeof answer === "string") {
      displayAnswer = answer
    } else {
      displayAnswer = JSON.stringify(answer)
    }
  }

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <p className="text-sm font-medium text-blue-900 mb-2">Câu trả lời của bạn:</p>
      {displayAnswer ? (
        <p className="text-gray-900">{displayAnswer}</p>
      ) : (
        <p className="text-gray-500 italic">Chưa trả lời</p>
      )}
    </div>
  )
}
