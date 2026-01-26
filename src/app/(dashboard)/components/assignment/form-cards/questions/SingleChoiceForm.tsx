"use client"

import { OptionItem } from "@/app/(dashboard)/components/assignment/form-cards/questions/OptionsItem"
import { Button } from "@/components/ui/button"
import {
  QUESTION_ALERT_MESSAGES,
  QUESTION_CONFIRM_MESSAGES,
} from "@/lib/constants/assignment.constants"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { indexToLetter } from "@/lib/helpers/upload-assignment-files"
import type { Question } from "@/lib/hooks/assignment/useQuestionsManagement"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { isSingleChoiceAnswer } from "@/lib/types/question.types"
import { useCallback } from "react"

interface SingleChoiceFormProps {
  question: Question | BaseQuizQuestion
  onUpdate: (updates: Partial<BaseQuizQuestion> | Partial<Question>) => void
}

export function SingleChoiceForm({ question, onUpdate }: SingleChoiceFormProps) {
  const contentOptions = question.content?.options
  const opts: string[] = Array.isArray(contentOptions) ? contentOptions : []

  const handleDeleteOption = (idxToDelete: number) => {
    if (opts.length <= 2) {
      alert(QUESTION_ALERT_MESSAGES.MIN_OPTIONS_REQUIRED)
      return
    }
    if (!confirm(QUESTION_CONFIRM_MESSAGES.DELETE_OPTION)) return
    const newOpts = opts.filter((_, idx) => idx !== idxToDelete)
    const isAnswerDeleted =
      isSingleChoiceAnswer(question.answer) && question.answer.letter === indexToLetter(idxToDelete)
    onUpdate({
      content: { type: QUESTION_TYPE.SINGLE_CHOICE, options: newOpts },
      ...(isAnswerDeleted && { answer: undefined }),
    })
  }

  const handleSelectAnswer = useCallback(
    (value: string, index: number) => {
      onUpdate({ answer: { letter: indexToLetter(index) } as Partial<Question> })
    },
    [onUpdate]
  )

  const handleUpdateOption = (index: number, value: string) => {
    const newOpts = [...opts]
    newOpts[index] = value
    onUpdate({ content: { type: QUESTION_TYPE.SINGLE_CHOICE, options: newOpts } })
  }

  const currentAnswer = isSingleChoiceAnswer(question.answer) ? question.answer.letter : null

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-700">Lựa chọn</label>
      <div className="grid grid-cols-2 gap-2">
        {opts.map((opt, idx) => (
          <OptionItem
            key={idx}
            opt={opt}
            idx={idx}
            isSelected={currentAnswer === indexToLetter(idx)}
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
            className="text-sm border-dashed border-gray-400 rounded-3xl"
          >
            + Thêm lựa chọn
          </Button>
        )}
      </div>
    </div>
  )
}
