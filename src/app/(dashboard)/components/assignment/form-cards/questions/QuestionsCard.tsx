"use client"

import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { QuestionForm } from "@/app/(dashboard)/components/assignment/form-cards/questions/QuestionForm"
import { Button } from "@/components/ui/button"
import { ASSIGNMENT_STATUS } from "@/lib/constants"
import { useQuestionsAutosave, useQuestionsManagement } from "@/lib/hooks/assignment"
import type { BaseQuizQuestion, FormData } from "@/lib/types/assignment.types"
import { useCallback, useMemo, useState } from "react"

interface QuestionsCardProps {
  formData: FormData
  assignmentId: string | null
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function QuestionsCard({ formData, assignmentId, onFormChange }: QuestionsCardProps) {
  const questions = useMemo(() => formData.questions || [], [formData.questions])
  const isPublished = formData.assignmentStatus === ASSIGNMENT_STATUS.PUBLISHED
  const {
    questions: localQuestions,
    addQuestion,
    updateQuestionField,
    removeQuestion,
  } = useQuestionsManagement({
    assignmentId,
    initialQuestions: questions,
  })

  const [isAdding, setIsAdding] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleAutosaveError = (error: string, _deletedQuestionId?: string) => {
    setErrorMessage(error)
    setShowErrorDialog(true)
  }

  const handleRemoveDeletedQuestion = useCallback(
    (questionId: string) => {
      removeQuestion(questionId)
    },
    [removeQuestion]
  )

  // Auto-save questions with debounce
  useQuestionsAutosave({
    questions: localQuestions,
    onError: handleAutosaveError,
    onRemoveQuestion: handleRemoveDeletedQuestion,
  })

  const handleAddQuestion = useCallback(async () => {
    if (!assignmentId) return
    setIsAdding(true)
    try {
      const newQuestion = await addQuestion()
      if (newQuestion) {
        // Sync to parent with new question added
        onFormChange("questions", [...localQuestions, newQuestion])
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsAdding(false)
    }
  }, [assignmentId, addQuestion, localQuestions, onFormChange])

  const handleUpdateQuestion = useCallback(
    (questionId: string, updates: BaseQuizQuestion) => {
      updateQuestionField(questionId, updates)
      // Sync to parent after updating
      const updated = localQuestions.map((q) => (q.id === questionId ? { ...q, ...updates } : q))
      onFormChange("questions", updated)
    },
    [localQuestions, updateQuestionField, onFormChange]
  )

  const handleDeleteQuestion = useCallback(
    (questionId: string) => {
      removeQuestion(questionId)
      // Sync to parent after deleting
      const updated = localQuestions.filter((q) => q.id !== questionId)
      onFormChange("questions", updated)
    },
    [localQuestions, removeQuestion, onFormChange]
  )

  return (
    <>
      <ErrorDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        message={errorMessage || ""}
      />

      <div className="space-y-2">
        <div className="mb-2">
          <h3 className="text-lg font-semibold text-gray-900">
            Câu hỏi{isPublished && <span className="text-red-500 ml-1">*</span>}
          </h3>
        </div>
        {localQuestions.length > 0 &&
          localQuestions
            .filter((q) => q.id)
            .sort((a, b) => (a.order || 0) - (b.order || 0))
            .map((q, index) => (
              <QuestionForm
                key={q.id}
                question={q}
                questionNumber={index + 1}
                onUpdate={(updates) =>
                  handleUpdateQuestion(q.id as string, updates as BaseQuizQuestion)
                }
                onDelete={() => handleDeleteQuestion(q.id as string)}
                hideDelete={localQuestions.length === 1}
              />
            ))}

        <Button
          onClick={handleAddQuestion}
          disabled={isAdding}
          className=" border border-gray-400 rounded-3xl"
        >
          {isAdding ? "Đang thêm..." : `+ Thêm câu hỏi ${localQuestions.length > 0 ? "mới" : ""}`}
        </Button>
      </div>
    </>
  )
}
