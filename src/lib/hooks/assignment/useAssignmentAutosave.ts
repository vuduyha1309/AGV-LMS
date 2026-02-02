import { SAVE_STATUS } from "@/lib/constants"
import { useDebounce } from "@/lib/hooks/assignment/useDebounce"
import type { FormData } from "@/lib/types/assignment.types"
import type { SaveStatus } from "@/lib/types/autosave.types"
import { useCallback, useEffect, useRef, useState } from "react"

interface UseAssignmentAutosaveProps {
  formData: FormData
  assignmentId: string | null
  autosaveAssignment: React.MutableRefObject<(data: Partial<FormData>) => Promise<void>>
}

export function useAssignmentAutoSave({
  formData,
  assignmentId,
  autosaveAssignment,
}: UseAssignmentAutosaveProps) {
  const callbackRef = useRef<(() => void) | undefined>(undefined)
  const previousDataRef = useRef<Partial<FormData> | null>(null)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle")
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null)

  const getChangedFields = useCallback(
    (current: Partial<FormData>, previous: Partial<FormData> | null): Partial<FormData> => {
      if (!previous) return {}

      const changedFields: Partial<FormData> = {}

      if (current.title !== previous.title) {
        changedFields.title = current.title
      }
      if (current.description !== previous.description) {
        changedFields.description = current.description
      }
      if (current.instructions !== previous.instructions) {
        changedFields.instructions = current.instructions
      }
      if (current.duration !== previous.duration) {
        changedFields.duration = current.duration
      }
      if (current.maxScore !== previous.maxScore) {
        changedFields.maxScore = current.maxScore
      }
      if (JSON.stringify(current.tags) !== JSON.stringify(previous.tags)) {
        changedFields.tags = current.tags
      }
      if (current.shouldShuffleQuestions !== previous.shouldShuffleQuestions) {
        changedFields.shouldShuffleQuestions = current.shouldShuffleQuestions
      }
      if (JSON.stringify(current.rubric) !== JSON.stringify(previous.rubric)) {
        changedFields.rubric = current.rubric
      }

      return changedFields
    },
    []
  )

  useEffect(() => {
    callbackRef.current = async () => {
      if (!assignmentId) return

      const autosaveData = {
        title: formData.title,
        description: formData.description,
        instructions: formData.instructions,
        duration: formData.duration,
        maxScore: formData.maxScore,
        tags: formData.tags,
        shouldShuffleQuestions: formData.shouldShuffleQuestions,
        rubric: formData.rubric,
      }

      // Initialize on first run
      if (previousDataRef.current === null) {
        previousDataRef.current = autosaveData
        return
      }

      const changedFields = getChangedFields(autosaveData, previousDataRef.current)
      if (Object.keys(changedFields).length > 0) {
        previousDataRef.current = autosaveData
        try {
          setSaveStatus(SAVE_STATUS.SAVING as SaveStatus)
          await autosaveAssignment.current(changedFields as Record<string, unknown>)
          setSaveStatus(SAVE_STATUS.SAVED as SaveStatus)
          setLastSavedAt(new Date())
        } catch (error) {
          console.error("Autosave error:", error)
          setSaveStatus(SAVE_STATUS.ERROR as SaveStatus)
        }
      }
    }
  }, [assignmentId, formData, autosaveAssignment, getChangedFields])

  useDebounce(formData, 500, () => {
    callbackRef.current?.()
  })

  return { saveStatus, lastSavedAt }
}
