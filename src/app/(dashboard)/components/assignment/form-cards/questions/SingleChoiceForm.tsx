"use client"

import { Button } from "@/app/components/ui/button"
import { Input } from "@/app/components/ui/input"
import type { Question } from "@/app/hooks/assignment/useQuestionsManagement"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { indexToLetter } from "@/lib/helpers/upload-assignment-files"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { isSingleChoiceAnswer, type SingleChoiceAnswer } from "@/lib/types/question.types"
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
      alert("Phải có ít nhất 2 lựa chọn")
      return
    }
    const newOpts = opts.filter((_, idx) => idx !== idxToDelete)
    const isAnswerDeleted =
      isSingleChoiceAnswer(question.answer) && question.answer.index === idxToDelete
    onUpdate({
      content: {
        type: QUESTION_TYPE.SINGLE_CHOICE,
        options: newOpts,
        body: question.content?.body,
      },
      ...(isAnswerDeleted && { answer: undefined }),
    })
  }

  const handleSelectAnswer = useCallback(
    (value: string, index: number) => {
      const update: Record<string, SingleChoiceAnswer> = {
        answer: { value, index },
      }
      onUpdate(update as Partial<Question> | Partial<BaseQuizQuestion>)
    },
    [onUpdate]
  )

  const currentAnswer = isSingleChoiceAnswer(question.answer)
    ? question.answer.value
    : typeof question.answer === "string"
    ? question.answer
    : question.answer && typeof question.answer === "object" && "value" in question.answer
    ? (question.answer as { value: string }).value
    : null

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-700">Lựa chọn</label>
      <div className="space-y-2">
        {opts.map((opt, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <label className="flex items-center gap-2 cursor-pointer flex-1 min-w-0">
              <input
                type="radio"
                name={`answer-${question.id}`}
                checked={currentAnswer === opt}
                onChange={() => handleSelectAnswer(opt, idx)}
                className="flex-shrink-0"
              />
              <span className="text-sm font-medium text-gray-600 flex-shrink-0">
                {indexToLetter(idx)}.
              </span>
              <Input
                value={opt}
                onChange={(e) => {
                  const newOpts = [...opts]
                  newOpts[idx] = e.target.value
                  onUpdate({
                    content: {
                      type: QUESTION_TYPE.SINGLE_CHOICE,
                      options: newOpts,
                      body: question.content?.body,
                    },
                  })
                }}
                placeholder="Nhập lựa chọn"
                className="text-sm flex-1"
              />
            </label>
            <Button
              onClick={() => handleDeleteOption(idx)}
              variant="ghost"
              size="sm"
              className="flex-shrink-0 text-red-500 hover:bg-red-50 h-8 w-8 p-0"
            >
              <ASSIGNMENT_PAGE_ICONS.TRASH className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>
      <Button
        onClick={() => {
          onUpdate({
            content: {
              type: QUESTION_TYPE.SINGLE_CHOICE,
              options: [...opts, ""],
              body: question.content?.body,
            },
          })
        }}
        variant="outline"
        className="w-1/4 text-sm border-dashed border-gray-400"
      >
        + Thêm lựa chọn
      </Button>
    </div>
  )
}
