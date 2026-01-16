"use client"

import { Button } from "@/app/components/ui/button"
import { Input } from "@/app/components/ui/input"
import type { Question } from "@/app/hooks/assignment/useQuestionsManagement"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"

interface SingleChoiceFormProps {
  question: Question
  onUpdate: (updates: Partial<Question>) => void
}

export function SingleChoiceForm({ question, onUpdate }: SingleChoiceFormProps) {
  const opts = Array.isArray(question.content?.options) ? question.content.options : []

  const handleDeleteOption = (idxToDelete: number) => {
    const newOpts = opts.filter((_, idx) => idx !== idxToDelete)
    const isAnswerDeleted = (question.answer?.index as number) === idxToDelete
    onUpdate({
      content: {
        type: QUESTION_TYPE.SINGLE_CHOICE,
        options: newOpts,
        body: question.content?.body,
      },
      ...(isAnswerDeleted && { answer: undefined }),
    })
  }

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
                checked={(question.answer?.value as string) === opt}
                onChange={() => onUpdate({ answer: { value: opt, index: idx } })}
                className="flex-shrink-0"
              />
              <span className="text-sm font-medium text-gray-600 flex-shrink-0">
                {String.fromCharCode(65 + idx)}.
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
        className="w-full text-sm"
      >
        + Thêm lựa chọn
      </Button>
    </div>
  )
}
