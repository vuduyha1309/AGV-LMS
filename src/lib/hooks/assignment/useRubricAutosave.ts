import { RUBRIC_ERROR_MESSAGES } from "@/lib/constants/assignment.constants"
import { useDebounce } from "@/lib/hooks/assignment/useDebounce"
import { useRubricMutations } from "@/lib/hooks/assignment/useRubricMutations"
import { RubricItem } from "@/lib/types/assignment.types"
import { useCallback, useRef } from "react"

interface UseRubricAutosaveProps {
  rubrics: RubricItem[]
  assignmentId: string | null
  onError?: (error: string) => void
  maxScore?: number | null
}

export function useRubricAutosave({
  rubrics,
  assignmentId,
  onError,
  maxScore,
}: UseRubricAutosaveProps) {
  const previousRubricsRef = useRef<RubricItem[] | null>(null)
  const { handleSave } = useRubricMutations()

  // Validate rubric points
  const isValid = useCallback(() => {
    // Check if maxScore is set
    if (!maxScore && maxScore !== 0) {
      return false
    }

    // Calculate total rubric points
    const totalPoints = rubrics.reduce((sum, r) => sum + (r.points || 0), 0)

    // Check if total points exceed maxScore
    if (totalPoints > maxScore) {
      onError?.("Tổng điểm rubric không được vượt quá điểm của bài tập")
      return false
    }

    return true
  }, [rubrics, maxScore, onError])

  const saveChanges = useCallback(
    async (rubricsToSave: RubricItem[]) => {
      if (!assignmentId) return

      // Validate before saving
      if (!isValid()) {
        return
      }

      try {
        for (const rubric of rubricsToSave) {
          if (rubric.id) {
            const result = await handleSave(assignmentId, rubric)

            if (!result.success) {
              onError?.(result.error || RUBRIC_ERROR_MESSAGES.SAVE_FAILED)
            }
          }
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : RUBRIC_ERROR_MESSAGES.AUTOSAVE_FAILED
        onError?.(errorMessage)
      }
    },
    [assignmentId, handleSave, onError, isValid]
  )

  useDebounce(
    rubrics,
    1000,
    useCallback(
      (debouncedRubrics) => {
        if (!debouncedRubrics || debouncedRubrics.length === 0) return

        const currentDataString = JSON.stringify(debouncedRubrics)
        const previousDataString = JSON.stringify(previousRubricsRef.current)

        if (previousDataString !== currentDataString && previousRubricsRef.current !== null) {
          saveChanges(debouncedRubrics)
        }

        previousRubricsRef.current = debouncedRubrics
      },
      [saveChanges]
    )
  )
}
