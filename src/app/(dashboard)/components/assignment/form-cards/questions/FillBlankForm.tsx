"use client"

import { Input } from "@/app/components/ui/input"
import type { Question } from "@/app/hooks/assignment/useQuestionsManagement"

interface FillBlankFormProps {
  question: Question
  onUpdate: (updates: Partial<Question>) => void
}

export function FillBlankForm({ question, onUpdate }: FillBlankFormProps) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">Đáp án</label>
      <Input
        value={(question.answer?.value as string) || ""}
        onChange={(e) => onUpdate({ answer: { value: e.target.value } })}
        placeholder="Nhập đáp án"
      />
    </div>
  )
}
