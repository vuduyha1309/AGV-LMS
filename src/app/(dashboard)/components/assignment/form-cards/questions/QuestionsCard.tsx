"use client"

import { QuestionForm } from "@/app/(dashboard)/components/assignment/form-cards/questions/QuestionForm"
import { Button } from "@/app/components/ui/button"
import {
  useQuestionsManagement,
  type Question,
} from "@/app/hooks/assignment/useQuestionsManagement"
import { useState } from "react"

interface QuestionsCardProps {
  assignmentId: string | null
  initialQuestions?: Question[]
}

export function QuestionsCard({ assignmentId, initialQuestions = [] }: QuestionsCardProps) {
  const { questions, addQuestion, updateQuestionField, removeQuestion } = useQuestionsManagement({
    assignmentId,
    initialQuestions,
  })

  const [isAdding, setIsAdding] = useState(false)

  const handleAddQuestion = async () => {
    if (!assignmentId) return
    setIsAdding(true)
    try {
      await addQuestion()
    } catch (error) {
      console.error("Failed to add question:", error)
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="space-y-4">
      {questions.length > 0 && (
        <div className="space-y-3">
          {questions.map((q) => (
            <QuestionForm
              key={q.id}
              question={q}
              onUpdate={(updates) => updateQuestionField(q.id, updates as Partial<Question>)}
              onDelete={() => removeQuestion(q.id)}
            />
          ))}
        </div>
      )}

      <Button onClick={handleAddQuestion} disabled={isAdding} className="w-full">
        {isAdding ? "Đang thêm..." : `+ Thêm câu hỏi ${questions.length > 0 ? "mới" : ""}`}
      </Button>
    </div>
  )
}
