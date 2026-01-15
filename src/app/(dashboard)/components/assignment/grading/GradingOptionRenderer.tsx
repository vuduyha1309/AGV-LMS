"use client"

import { CheckCircle, XCircle } from "lucide-react"

interface GradingOptionRendererProps {
  options: unknown[]
  submittedAnswer: unknown
  correctAnswer: unknown
}

const isAnswerSelected = (submittedAnswer: unknown, letter: string, optionStr: string): boolean => {
  return submittedAnswer === letter || submittedAnswer === optionStr
}

const getCorrectOption = (correctAnswer: unknown): string | null => {
  if (
    typeof correctAnswer === "object" &&
    correctAnswer !== null &&
    "correctOption" in correctAnswer
  ) {
    const answer = correctAnswer as Record<string, unknown>
    return (answer.correctOption as string) || null
  }
  return null
}

const isAnswerCorrect = (correctAnswer: unknown, letter: string, optionStr: string): boolean => {
  const correctOption = getCorrectOption(correctAnswer)
  if (correctOption) {
    return letter === correctOption
  }
  return correctAnswer === letter || correctAnswer === optionStr
}

export function GradingOptionRenderer({
  options,
  submittedAnswer,
  correctAnswer,
}: GradingOptionRendererProps) {
  return (
    <>
      {options.map((option, idx) => {
        const letter = String.fromCharCode(65 + idx)
        const optionStr = String(option)
        const isSelected = isAnswerSelected(submittedAnswer, letter, optionStr)
        const isCorrect = isAnswerCorrect(correctAnswer, letter, optionStr)

        return (
          <div
            key={idx}
            className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
              isSelected && isCorrect
                ? "bg-green-50 border-green-300"
                : isSelected && !isCorrect
                ? "bg-red-50 border-red-300"
                : isCorrect && !isSelected
                ? "bg-blue-50 border-blue-300"
                : "bg-gray-50 border-gray-200"
            }`}
          >
            <span className="font-semibold text-gray-700">{letter}.</span>
            <span className="text-gray-900">{optionStr}</span>

            <div className="ml-auto flex items-center gap-2">
              {isSelected && isCorrect && (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-xs font-medium text-green-600">Đúng</span>
                </>
              )}
              {isSelected && !isCorrect && (
                <>
                  <XCircle className="w-5 h-5 text-red-600" />
                  <span className="text-xs font-medium text-red-600">Sai</span>
                </>
              )}
              {isCorrect && !isSelected && (
                <>
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-xs font-medium text-blue-600">Đáp án</span>
                </>
              )}
            </div>
          </div>
        )
      })}
    </>
  )
}
