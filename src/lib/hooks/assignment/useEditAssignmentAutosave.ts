import updateAssignmentMutation from "@/app/(dashboard)/data/mutations/update-assignment.mutation"
import { useDebounce } from "@/lib/hooks/assignment/useDebounce"
import type { FormData } from "@/lib/types/assignment.types"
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
          ...(data.shouldShuffleQuestions !== undefined && {
            shouldShuffleQuestions: data.shouldShuffleQuestions,
          }),
        })
      } catch (error) {
        console.error(error)
      }
    },
    [assignmentId, updateAssignment]
  )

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
      if (current.duration !== previous.duration) {
        changedFields.duration = current.duration
      }
      if (current.instructions !== previous.instructions) {
        changedFields.instructions = current.instructions
      }
      if (current.maxScore !== previous.maxScore) {
        changedFields.maxScore = current.maxScore
      }
      if (JSON.stringify(current.rubric) !== JSON.stringify(previous.rubric)) {
        changedFields.rubric = current.rubric
      }
      if (JSON.stringify(current.tags) !== JSON.stringify(previous.tags)) {
        changedFields.tags = current.tags
      }
      if (current.shouldShuffleQuestions !== previous.shouldShuffleQuestions) {
        changedFields.shouldShuffleQuestions = current.shouldShuffleQuestions
      }

      return changedFields
    },
    []
  )

  useDebounce(
    formData,
    500,
    useCallback(
      (debouncedFormData) => {
        if (!debouncedFormData) return

        if (previousDataRef.current !== null) {
          const changedFields = getChangedFields(debouncedFormData, previousDataRef.current)
          if (Object.keys(changedFields).length > 0) {
            saveChanges(changedFields)
          }
        }

        previousDataRef.current = debouncedFormData
      },
      [saveChanges, getChangedFields]
    )
  )
}
