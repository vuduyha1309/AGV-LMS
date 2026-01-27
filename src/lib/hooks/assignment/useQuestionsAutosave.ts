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

  const getChangedQuestions = useCallback(
    (current: BaseQuizQuestion[], previous: BaseQuizQuestion[] | null): BaseQuizQuestion[] => {
      if (!previous) return []

      const previousMap = new Map(previous.map((q) => [q.id, q]))
      const changedQuestions: BaseQuizQuestion[] = []

      for (const currentQuestion of current) {
        if (!currentQuestion.id) continue

        const previousQuestion = previousMap.get(currentQuestion.id)
        if (!previousQuestion) continue

        if (
          currentQuestion.question !== previousQuestion.question ||
          JSON.stringify(currentQuestion.answer) !== JSON.stringify(previousQuestion.answer) ||
          currentQuestion.order !== previousQuestion.order ||
          currentQuestion.shouldRequireFileUpload !== previousQuestion.shouldRequireFileUpload ||
          JSON.stringify(currentQuestion.content) !== JSON.stringify(previousQuestion.content)
        ) {
          changedQuestions.push(currentQuestion)
        }
      }

      return changedQuestions
    },
    []
  )

  useDebounce(
    questions,
    3000,
    useCallback(
      (debouncedQuestions) => {
        if (!debouncedQuestions || debouncedQuestions.length === 0) return

        // Initialize previousQuestionsRef on first run
        if (previousQuestionsRef.current === null) {
          previousQuestionsRef.current = debouncedQuestions
          return
        }

        const changedQuestions = getChangedQuestions(
          debouncedQuestions,
          previousQuestionsRef.current
        )
        if (changedQuestions.length > 0) {
          saveChanges(changedQuestions)
        }

        previousQuestionsRef.current = debouncedQuestions
      },
      [saveChanges, getChangedQuestions]
    )
  )
}
