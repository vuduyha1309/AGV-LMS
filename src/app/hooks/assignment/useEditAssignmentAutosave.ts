"use client"

import updateAssignmentMutation from "@/app/(dashboard)/data/mutations/update-assignment.mutation"
import type { FormData } from "@/lib/types/assignment.types"
import { useDebounce } from "@/app/hooks/assignment/useDebounce"
import { useMutation } from "@blitzjs/rpc"
import { useCallback, useRef } from "react"

interface UseEditAssignmentAutosaveProps {
  formData: Partial<FormData> | null
  assignmentId: string
}

export function useEditAssignmentAutosave({
  formData,
  assignmentId,
}: UseEditAssignmentAutosaveProps) {
  const previousDataRef = useRef<Partial<FormData> | null>(null)
  const [updateAssignment] = useMutation(updateAssignmentMutation)

  const saveChanges = useCallback(
    async (data: Partial<FormData>) => {
      try {
        await updateAssignment({
          id: assignmentId,
          ...(data.title !== undefined && { title: data.title }),
          ...(data.description !== undefined && { description: data.description }),
          ...(data.duration !== undefined && { duration: data.duration }),
          ...(data.instructions !== undefined && { instructions: data.instructions }),
          ...(data.maxScore !== undefined && { maxScore: data.maxScore }),
          ...(data.rubric !== undefined && { rubric: data.rubric }),
          ...(data.tags !== undefined && { tags: data.tags }),
          ...(data.canSubmitLate !== undefined && { canSubmitLate: data.canSubmitLate }),
          ...(data.shouldRequireFileUpload !== undefined && {
            shouldRequireFileUpload: data.shouldRequireFileUpload,
          }),
        })
      } catch (error) {
        console.error("Autosave failed:", error)
      }
    },
    [assignmentId, updateAssignment]
  )

  useDebounce(
    formData,
    500,
    useCallback(
      (debouncedFormData) => {
        if (!debouncedFormData) return

        const currentDataString = JSON.stringify(debouncedFormData)
        const previousDataString = JSON.stringify(previousDataRef.current)

        if (previousDataString !== currentDataString && previousDataRef.current !== null) {
          saveChanges(debouncedFormData)
        }

        previousDataRef.current = debouncedFormData
      },
      [saveChanges]
    )
  )
}
