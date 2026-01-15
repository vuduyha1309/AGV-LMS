"use client"

import { AnswerDisplay, OptionRenderer } from "@/app/(dashboard)/components/assignment/detail/"
import { QUESTION_TYPE } from "@/lib/constants"

interface QuestionItemProps {
  index: number
  question: {
    id: string
    question: string | null
    content: unknown
  }
  submittedAnswer: unknown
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

export function QuestionItem({ index, question, submittedAnswer }: QuestionItemProps) {
  const questionType = getQuestionType(question.content)
  const options = extractOptions(question.content)

  return (
    <div className="p-5 border border-gray-200 rounded-lg bg-white space-y-4">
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
                  <OptionRenderer options={options} submittedAnswer={submittedAnswer} />
                ) : (
                  <p className="text-gray-500 text-sm">Chưa có tùy chọn</p>
                )}
              </div>
            </div>
          )}

          {(questionType === QUESTION_TYPE.FILL_BLANK ||
            (questionType !== QUESTION_TYPE.SINGLE_CHOICE &&
              questionType !== QUESTION_TYPE.FILL_BLANK)) && (
            <AnswerDisplay answer={submittedAnswer} />
          )}
        </div>
      </div>
    </div>
  )
}
