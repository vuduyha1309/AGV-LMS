"use client"

import { GradingOptionRenderer } from "@/app/(dashboard)/components/assignment/grading/GradingOptionRenderer"

interface GradingQuestionItemProps {
  index: number
  question: {
    id: string
    question: string | null
    content: unknown
  }
  submittedAnswer: unknown
  correctAnswer: unknown
}

const getQuestionType = (content: unknown): string | null => {
  if (typeof content === "object" && content !== null && "type" in content) {
    return (content as { type?: string }).type || null
  }
  return null
}

const extractOptions = (content: unknown): unknown[] | null => {
  if (typeof content !== "object" || !content) return null
  const opts = (content as Record<string, unknown>)?.options
  if (!opts) return null

  let options: unknown[] = []
  if (Array.isArray(opts)) {
    options = opts
  } else if (typeof opts === "object") {
    options = Object.values(opts)
  }

  return options.length > 0 ? options : null
}

export function GradingQuestionItem({
  index,
  question,
  submittedAnswer,
  correctAnswer,
}: GradingQuestionItemProps) {
  const questionType = getQuestionType(question.content)
  const options = extractOptions(question.content)

  return (
    <div className="p-5 border-2 border-gray-200 rounded-lg bg-white space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary-blue text-white rounded-full text-sm font-bold">
          {index + 1}
        </span>
        <div className="flex-1 w-full">
          {question.question && (
            <p className="font-medium text-gray-900 mb-3">{question.question}</p>
          )}

          {questionType === "single-choice" && (
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Các lựa chọn:</p>
              <div className="space-y-2">
                {options ? (
                  <GradingOptionRenderer
                    options={options}
                    submittedAnswer={submittedAnswer}
                    correctAnswer={correctAnswer}
                  />
                ) : (
                  <p className="text-gray-500 text-sm">Chưa có tùy chọn</p>
                )}
              </div>
            </div>
          )}

          {questionType === "fill-blank" && (
            <>
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Trả lời của bạn:</p>
                <div className="p-3 bg-gray-50 rounded border border-gray-200">
                  <p className="text-sm text-gray-900">
                    {submittedAnswer ? String(submittedAnswer) : "Chưa trả lời"}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-xs font-medium text-gray-600 mb-2">Đáp án đúng:</p>
                <div className="p-2 bg-white rounded border border-green-300">
                  <p className="text-sm text-gray-900 font-medium">
                    {correctAnswer ? String(correctAnswer) : "Chưa có đáp án"}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
