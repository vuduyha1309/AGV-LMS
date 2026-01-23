"use client"

import { useDebounce } from "@/lib/hooks/assignment/useDebounce"
import { useQuestionMutations } from "@/lib/hooks/assignment/useQuestionMutations"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { useCallback, useRef } from "react"

interface UseQuestionsAutosaveProps {
  questions: BaseQuizQuestion[]
  onError?: (error: string, deletedQuestionId?: string) => void
  onRemoveQuestion?: (questionId: string) => void
}

export function useQuestionsAutosave({
  questions,
  onError,
  onRemoveQuestion,
}: UseQuestionsAutosaveProps) {
  const previousQuestionsRef = useRef<BaseQuizQuestion[] | null>(null)
  const { handleSave } = useQuestionMutations()

  const saveChanges = useCallback(
    async (questionsToSave: BaseQuizQuestion[]) => {
      try {
        for (const question of questionsToSave) {
          if (question.id) {
            const result = await handleSave(question)

            if (!result.success && result.error?.includes("does not exist")) {
              onError?.("Câu hỏi đã bị xóa. Vui lòng reload trang.", question.id)
              onRemoveQuestion?.(question.id)
            } else if (!result.success) {
              onError?.(result.error || "Lỗi khi lưu câu hỏi")
            }
          }
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Questions autosave failed"
        onError?.(errorMessage)
      }
    },
    [handleSave, onError, onRemoveQuestion]
  )

  useDebounce(
    questions,
    1000,
    useCallback(
      (debouncedQuestions) => {
        if (!debouncedQuestions || debouncedQuestions.length === 0) return

        const currentDataString = JSON.stringify(debouncedQuestions)
        const previousDataString = JSON.stringify(previousQuestionsRef.current)

        if (previousDataString !== currentDataString && previousQuestionsRef.current !== null) {
          saveChanges(debouncedQuestions)
        }

        previousQuestionsRef.current = debouncedQuestions
      },
      [saveChanges]
    )
  )
}
