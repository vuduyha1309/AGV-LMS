"use client"

import { FillBlankForm } from "@/app/(dashboard)/components/assignment/form-cards/questions/FillBlankForm"
import { SingleChoiceForm } from "@/app/(dashboard)/components/assignment/form-cards/questions/SingleChoiceForm"
import { Button } from "@/app/components/ui/button"
import { Textarea } from "@/app/components/ui/textarea"
import type { Question } from "@/app/hooks/assignment/useQuestionsManagement"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { QuestionType } from "@/lib/types/question.types"
import { Trash2 } from "lucide-react"
import { useState } from "react"

interface QuestionFormProps {
  question: Question
  onUpdate: (updates: Partial<Question>) => void
  onDelete: () => void
}

export function QuestionForm({ question, onUpdate, onDelete }: QuestionFormProps) {
  const [activeType, setActiveType] = useState<QuestionType>(
    question.content?.type || QUESTION_TYPE.SINGLE_CHOICE
  )

  const handleTypeChange = (newType: QuestionType) => {
    setActiveType(newType)
    onUpdate({ content: { ...question.content, type: newType } })
  }

  return (
    <div className="p-4 border rounded-lg bg-white space-y-4">
      <div className="flex justify-between items-center">
        <div className="text-sm font-semibold text-gray-900">Câu #{question.id.slice(-4)}</div>
        <Button
          onClick={onDelete}
          variant="ghost"
          size="sm"
          className="text-red-500 h-8 w-8 p-0 hover:bg-red-50"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="inline-flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg p-1 w-fit">
        <button
          onClick={() => handleTypeChange(QUESTION_TYPE.SINGLE_CHOICE)}
          className={`px-3 py-1.5 text-sm font-medium rounded transition-all ${
            activeType === QUESTION_TYPE.SINGLE_CHOICE
              ? "text-white bg-blue-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Trắc nghiệm
        </button>
        <button
          onClick={() => handleTypeChange(QUESTION_TYPE.FILL_BLANK)}
          className={`px-3 py-1.5 text-sm font-medium rounded transition-all ${
            activeType === QUESTION_TYPE.FILL_BLANK
              ? "text-white bg-blue-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Điền chỗ trống
        </button>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Nội dung câu hỏi</label>
        <Textarea
          value={question.question}
          onChange={(e) => onUpdate({ question: e.target.value })}
          placeholder="Ví dụ: Thủ đô của Việt Nam là gì?"
          rows={3}
          className="text-sm resize-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {question.content?.type === QUESTION_TYPE.SINGLE_CHOICE && (
        <SingleChoiceForm question={question} onUpdate={onUpdate} />
      )}

      {question.content?.type === QUESTION_TYPE.FILL_BLANK && (
        <FillBlankForm question={question} onUpdate={onUpdate} />
      )}
    </div>
  )
}
