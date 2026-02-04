"use client"

import {
  FillBlankForm,
  SingleChoiceForm,
} from "@/app/(dashboard)/components/assignment/form-cards/questions"
import { FileUploadSection } from "@/app/(dashboard)/components/assignment/form-cards/questions/FileUploadSection"
import { QuestionHeader } from "@/app/(dashboard)/components/assignment/form-cards/questions/QuestionHeader"
import { Textarea } from "@/components/ui/textarea"
import {
  ASSIGNMENT_VALIDATION,
  QUESTION_CONFIRM_MESSAGES,
} from "@/lib/constants/assignment.constants"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { useQuestionTypeForm } from "@/lib/hooks/assignment/useQuestionTypeForm"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { QuestionType } from "@/lib/types/question.types"
import { useEffect, useMemo, useState } from "react"

interface QuestionFormProps {
  question: BaseQuizQuestion
  questionNumber: number
  onUpdate: (updates: Partial<BaseQuizQuestion>) => void
  onDelete: () => void
  hideDelete?: boolean
}

export function QuestionForm({
  question,
  questionNumber,
  onUpdate,
  onDelete,
  hideDelete,
}: QuestionFormProps) {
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
      <QuestionHeader
        order={questionNumber}
        activeType={activeType}
        onTypeChange={handleTypeChange}
        onDelete={handleDeleteQuestion}
        hideDelete={hideDelete}
      />

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Nội dung câu hỏi ({question.question?.length || 0}/
          {ASSIGNMENT_VALIDATION.QUESTION_TEXT_MAX_LENGTH})
          <span className="text-red-500 ml-1">*</span>
        </label>
        <Textarea
          value={question.question}
          onChange={(e) => onUpdate({ question: e.target.value })}
          placeholder="Ví dụ: Thủ đô của Việt Nam là gì?"
          rows={3}
          className="text-sm resize-none focus:ring-2 focus:ring-primary"
          maxLength={ASSIGNMENT_VALIDATION.QUESTION_TEXT_MAX_LENGTH}
        />
      </div>

      {form}

      {activeType === QUESTION_TYPE.FILL_BLANK && (
        <FileUploadSection
          shouldRequireFileUpload={question.shouldRequireFileUpload ?? false}
          onToggle={(checked) => onUpdate({ shouldRequireFileUpload: checked })}
        />
      )}
    </div>
  )
}
