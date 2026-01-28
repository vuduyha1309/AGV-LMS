"use client"

import { OptionItem } from "@/app/(dashboard)/components/assignment/form-cards/questions/OptionsItem"
import { Button } from "@/components/ui/button"
import {
  QUESTION_ALERT_MESSAGES,
  QUESTION_CONFIRM_MESSAGES,
} from "@/lib/constants/assignment.constants"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import type { Question } from "@/lib/hooks/assignment/useQuestionsManagement"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { isSingleChoiceAnswer } from "@/lib/types/question.types"
import { useCallback, useMemo } from "react"

interface SingleChoiceFormProps {
  question: Question | BaseQuizQuestion
  onUpdate: (updates: Partial<BaseQuizQuestion> | Partial<Question>) => void
}

export function SingleChoiceForm({ question, onUpdate }: SingleChoiceFormProps) {
  const contentOptions = question.content?.options
  const opts = useMemo(
    () => (Array.isArray(contentOptions) ? contentOptions : []),
    [contentOptions]
  )

  const handleDeleteOption = (idxToDelete: number) => {
    if (opts.length <= 2) {
      alert(QUESTION_ALERT_MESSAGES.MIN_OPTIONS_REQUIRED)
      return
    }
    if (!confirm(QUESTION_CONFIRM_MESSAGES.DELETE_OPTION)) return
    const newOpts = opts.filter((_, idx) => idx !== idxToDelete)
    const isAnswerDeleted =
      isSingleChoiceAnswer(question.answer) && question.answer.index === idxToDelete
    onUpdate({
      content: { type: QUESTION_TYPE.SINGLE_CHOICE, options: newOpts },
      ...(isAnswerDeleted && { answer: undefined }),
    })
  }

  const handleSelectAnswer = useCallback(
    (letter: string, index: number) => {
      // Store answer as just the letter (A, B, C, D)
      onUpdate({ answer: { value: letter.toUpperCase(), index } })
    },
    [onUpdate]
  )

  const handleUpdateOption = (index: number, value: string) => {
    const newOpts = [...opts]
    newOpts[index] = value
    onUpdate({ content: { type: QUESTION_TYPE.SINGLE_CHOICE, options: newOpts } })
  }

  const currentAnswerIndex = isSingleChoiceAnswer(question.answer) ? question.answer.index : null

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-700">Lựa chọn</label>
      <div className="grid grid-cols-2 gap-2">
        {opts.map((opt, idx) => (
          <OptionItem
            key={idx}
            opt={opt}
            idx={idx}
            isSelected={currentAnswerIndex === idx}
            questionId={question.id}
            onSelectAnswer={handleSelectAnswer}
            onUpdateOption={handleUpdateOption}
            onDeleteOption={handleDeleteOption}
          />
        ))}
        {opts.length < 10 && (
          <Button
            onClick={() =>
              onUpdate({
                content: { type: QUESTION_TYPE.SINGLE_CHOICE, options: [...opts, ""] },
              })
            }
            variant="outline"
            className="text-sm text-blue-800 border-dashed border-blue-600 rounded-3xl w-1/3"
          >
            + Thêm lựa chọn
          </Button>
        )}
      </div>
    </div>
  )
}
