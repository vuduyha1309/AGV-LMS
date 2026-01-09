"use client"

import { ASSIGNMENT_PAGE_ICONS, QUESTION_TYPE } from "@/lib/constants"
import type {
  AssignmentQuestion,
  EssayQuestion,
  FillBlankQuestion,
  MultipleChoiceQuestion,
  SingleChoiceQuestion,
} from "@/lib/types/assignment.types"
import type { AssignmentType } from "@prisma/client"

interface QuestionListItemProps {
  question: AssignmentQuestion
  index: number
  onRemove: (index: number) => void
  assignmentType?: AssignmentType
}

type ContentType =
  | EssayQuestion["content"]
  | FillBlankQuestion["content"]
  | MultipleChoiceQuestion["content"]
  | SingleChoiceQuestion["content"]

function renderContent(content: ContentType | null): string {
  if (!content) return ""
  if (typeof content === "string") return content
  if (typeof content === "object") {
    if (
      content.type === QUESTION_TYPE.MULTIPLE_CHOICE ||
      content.type === QUESTION_TYPE.SINGLE_CHOICE
    ) {
      const options = content.options
        ?.map((opt: string, i: number) => `${String.fromCharCode(65 + i)}: ${opt}`)
        .join(", ")
      return `${content.body || ""} ${options ? `(Đáp án: ${options})` : ""}`
    }
  }
  return ""
}

function renderAnswer(question: AssignmentQuestion): string {
  if (question.type === QUESTION_TYPE.ESSAY) {
    return "Tự luận"
  }
  if (question.type === QUESTION_TYPE.FILL_BLANK) {
    return `Đáp án: ${question.answer}`
  }
  if (question.type === QUESTION_TYPE.MULTIPLE_CHOICE) {
    const answers = Array.isArray(question.answer) ? question.answer : [question.answer]
    return `Đáp án đúng: ${answers.join(", ")}`
  }
  if (question.type === QUESTION_TYPE.SINGLE_CHOICE) {
    return `Đáp án đúng: ${question.answer}`
  }
  return ""
}

export function QuestionListItem({ question: q, index, onRemove }: QuestionListItemProps) {
  return (
    <div className="border rounded-lg p-4 bg-gray-50 hover:bg-gray-100 transition-colors">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">Câu {index + 1}</span>
            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
              {q.type === QUESTION_TYPE.ESSAY
                ? "Tự luận"
                : q.type === QUESTION_TYPE.FILL_BLANK
                ? "Điền vào chỗ trống"
                : q.type === QUESTION_TYPE.MULTIPLE_CHOICE
                ? "Chọn nhiều đáp án"
                : "Chọn 1 đáp án"}
            </span>
          </div>

          <p className="text-sm text-gray-800 font-medium">{q.question}</p>

          {q.content && (
            <div className="text-xs text-gray-600 bg-white p-2 rounded border border-gray-200">
              {renderContent(q.content)}
            </div>
          )}

          <div className="text-xs text-green-700 bg-green-50 p-2 rounded border border-green-200">
            {renderAnswer(q)}
          </div>
        </div>

        <button
          onClick={() => onRemove(index)}
          className="p-2 hover:bg-red-100 rounded transition-colors flex-shrink-0"
          title="Xóa câu hỏi"
        >
          <ASSIGNMENT_PAGE_ICONS.X className="h-4 w-4 text-red-500" />
        </button>
      </div>
    </div>
  )
}
