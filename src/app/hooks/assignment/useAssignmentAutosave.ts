"use client"

import { useDebounce } from "@/app/hooks/assignment/useDebounce"
import type { FormData } from "@/lib/types/assignment.types"
import { useEffect, useRef } from "react"

interface UseAssignmentAutosaveProps {
  formData: FormData
  assignmentId: string | null
  autosaveAssignment: React.MutableRefObject<(data: Partial<FormData>) => Promise<void>>
}

export function useAssignmentAutosave({
  formData,
  assignmentId,
  autosaveAssignment,
}: UseAssignmentAutosaveProps) {
  const callbackRef = useRef<(() => void) | undefined>(undefined)
  const previousDataRef = useRef<Partial<FormData> | null>(null)

  useEffect(() => {
    callbackRef.current = () => {
      if (!assignmentId) return

      const autosaveData = {
        title: formData.title,
        description: formData.description,
        instructions: formData.instructions,
        duration: formData.duration,
        maxScore: formData.maxScore,
        tags: formData.tags,
        canSubmitLate: formData.canSubmitLate,
        shouldRequireFileUpload: formData.shouldRequireFileUpload,
        shouldShuffleQuestions: formData.shouldShuffleQuestions,
      }

      const dataChanged =
        !previousDataRef.current ||
        JSON.stringify(autosaveData) !== JSON.stringify(previousDataRef.current)

      if (dataChanged) {
        previousDataRef.current = autosaveData
        autosaveAssignment.current(autosaveData as Record<string, unknown>)
      }
    }
  }, [assignmentId, formData, autosaveAssignment])

  useDebounce(formData, 500, () => {
    callbackRef.current?.()
  })
}
