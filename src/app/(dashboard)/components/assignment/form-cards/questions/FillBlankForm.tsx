"use client"

import { Input } from "@/app/components/ui/input"
import type { Question } from "@/app/hooks/assignment/useQuestionsManagement"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { isFillBlankAnswer, type FillBlankAnswer } from "@/lib/types/question.types"
import { useCallback } from "react"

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

  const handleAnswerChange = useCallback(
    (text: string) => {
      const update: Record<string, FillBlankAnswer> = { answer: { text } }
      onUpdate(update as Partial<Question> | Partial<BaseQuizQuestion>)
    },
    [onUpdate]
  )

  return (
    <div>
      <label className="block text-sm font-medium mb-2">Đáp án</label>
      <Input
        value={currentAnswer}
        onChange={(e) => handleAnswerChange(e.target.value)}
        placeholder="Nhập đáp án"
      />
    </div>
  )
}
