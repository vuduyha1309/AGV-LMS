"use client"

import {
  FillBlankForm,
  SingleChoiceForm,
} from "@/app/(dashboard)/components/assignment/form-cards/questions"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { QUESTION_CONFIRM_MESSAGES } from "@/lib/constants/assignment.constants"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants/icons.constants"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { useQuestionTypeForm } from "@/lib/hooks/assignment/useQuestionTypeForm"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { QuestionType } from "@/lib/types/question.types"
import { useEffect, useMemo, useState } from "react"

interface QuestionFormProps {
  question: BaseQuizQuestion
  onUpdate: (updates: Partial<BaseQuizQuestion>) => void
  onDelete: () => void
}

export function QuestionForm({ question, onUpdate, onDelete }: QuestionFormProps) {
  const currentType = question.content?.type || QUESTION_TYPE.SINGLE_CHOICE
  const [activeType, setActiveType] = useState<QuestionType>(currentType)

  const handleDeleteQuestion = () => {
    if (!confirm(QUESTION_CONFIRM_MESSAGES.DELETE_QUESTION)) {
      return
    }
    onDelete()
  }

  useEffect(() => {
    setActiveType(currentType)
  }, [question.id, currentType])

  const handleTypeChange = (newType: QuestionType) => {
    setActiveType(newType)
    const updates: Partial<BaseQuizQuestion> = {
      content: { ...question.content, type: newType },
    }
    // Auto-reset shouldRequireFileUpload to false if changing to SINGLE_CHOICE
    if (newType === QUESTION_TYPE.SINGLE_CHOICE) {
      updates.shouldRequireFileUpload = false
    }
    onUpdate(updates)
  }

  const handleFormUpdate = useQuestionTypeForm({ question, onUpdate })

  const form = useMemo(() => {
    if (activeType === QUESTION_TYPE.SINGLE_CHOICE) {
      return <SingleChoiceForm question={question} onUpdate={handleFormUpdate} />
    }

    if (activeType === QUESTION_TYPE.FILL_BLANK) {
      return <FillBlankForm question={question} onUpdate={handleFormUpdate} />
    }

    return null
  }, [question, activeType, handleFormUpdate])
  if (!question.id) {
    return null
  }

  return (
    <div className="p-4 border rounded-[22px] bg-white space-y-4">
      <div className="flex justify-between items-center">
        <div className="text-sm font-semibold text-gray-900">Câu {question.order || 1}</div>
        <Button
          onClick={handleDeleteQuestion}
          variant="ghost"
          size="sm"
          className="text-red-500 h-8 w-8 p-0 hover:bg-red-50"
        >
          <ASSIGNMENT_PAGE_ICONS.TRASH className="h-4 w-4" />
        </Button>
      </div>

      <div className="inline-flex items-center gap-1 bg-white border border-gray-200 rounded-[24px] w-fit overflow-hidden">
        <button
          onClick={() => handleTypeChange(QUESTION_TYPE.SINGLE_CHOICE)}
          className={`px-3 py-1.5 text-sm font-medium transition-all rounded-l-[24px] ${
            activeType === QUESTION_TYPE.SINGLE_CHOICE
              ? "text-white bg-blue-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Trắc nghiệm
        </button>
        <button
          onClick={() => handleTypeChange(QUESTION_TYPE.FILL_BLANK)}
          className={`px-3 py-1.5 text-sm font-medium transition-all rounded-r-[24px] ${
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

      {form}

      {activeType === QUESTION_TYPE.FILL_BLANK && (
        <div className="flex flex-col gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-700">Yêu cầu tải file</label>
            <p className="text-xs text-gray-500 mt-1">
              Học sinh phải tải lên file để trả lời câu hỏi
            </p>
          </div>
          <Switch
            checked={question.shouldRequireFileUpload ?? false}
            onCheckedChange={(checked) => onUpdate({ shouldRequireFileUpload: checked })}
          />
        </div>
      )}
    </div>
  )
}
