"use client"

import { Input } from "@/app/components/ui/input"
import type { Question } from "@/app/hooks/assignment/useQuestionsManagement"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { isFillBlankAnswer, type FillBlankAnswer } from "@/lib/types/question.types"

interface FillBlankFormProps {
  question: Question | BaseQuizQuestion
  onUpdate: (updates: Partial<BaseQuizQuestion> | Partial<Question>) => void
}

export function FillBlankForm({ question, onUpdate }: FillBlankFormProps) {
  const currentAnswer = isFillBlankAnswer(question.answer)
    ? question.answer.text
    : typeof question.answer === "string"
    ? question.answer
    : question.answer && typeof question.answer === "object" && "value" in question.answer
    ? (question.answer as { value: string }).value
    : ""

  return (
    <div>
      <label className="block text-sm font-medium mb-2">Đáp án</label>
      <Input
        value={currentAnswer}
        onChange={(e) => {
          const update: Record<string, FillBlankAnswer> = { answer: { text: e.target.value } }
          onUpdate(update as Partial<Question> | Partial<BaseQuizQuestion>)
        }}
        placeholder="Nhập đáp án"
      />
    </div>
  )
}
