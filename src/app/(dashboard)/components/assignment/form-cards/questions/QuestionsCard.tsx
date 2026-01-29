"use client"

import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { QuestionForm } from "@/app/(dashboard)/components/assignment/form-cards/questions/QuestionForm"
import { Button } from "@/components/ui/button"
import { useQuestionsAutosave, useQuestionsManagement } from "@/lib/hooks/assignment"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { useState } from "react"

interface QuestionsCardProps {
  assignmentId: string | null
  initialQuestions?: BaseQuizQuestion[]
}

export function QuestionsCard({ assignmentId, initialQuestions = [] }: QuestionsCardProps) {
  const { questions, addQuestion, updateQuestionField, removeQuestion } = useQuestionsManagement({
    assignmentId,
    initialQuestions,
  })

  const [isAdding, setIsAdding] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleAutosaveError = (error: string, _deletedQuestionId?: string) => {
    setErrorMessage(error)
    setShowErrorDialog(true)
  }

  const handleRemoveDeletedQuestion = (questionId: string) => {
    // Remove the question from state if it was deleted
    removeQuestion(questionId)
  }

  // Auto-save questions with debounce
  useQuestionsAutosave({
    questions,
    onError: handleAutosaveError,
    onRemoveQuestion: handleRemoveDeletedQuestion,
  })

  const handleAddQuestion = async () => {
    if (!assignmentId) return
    setIsAdding(true)
    try {
      await addQuestion()
    } catch (error) {
      console.error(error)
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <>
      <ErrorDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        message={errorMessage || ""}
      />

      <div className="space-y-2">
        {questions.length > 0 &&
          questions
            .filter((q) => q.id)
            .map((q) => (
              <QuestionForm
                key={q.id}
                question={q}
                onUpdate={(updates) =>
                  updateQuestionField(q.id as string, updates as BaseQuizQuestion)
                }
                onDelete={() => removeQuestion(q.id as string)}
                hideDelete={questions.length === 1}
              />
            ))}

        <Button
          onClick={handleAddQuestion}
          disabled={isAdding}
          className=" border border-gray-400 rounded-3xl"
        >
          {isAdding ? "Đang thêm..." : `+ Thêm câu hỏi ${questions.length > 0 ? "mới" : ""}`}
        </Button>
      </div>
    </>
  )
}
