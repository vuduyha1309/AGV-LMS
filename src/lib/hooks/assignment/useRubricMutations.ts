import createRubricMutation from "@/app/(dashboard)/data/mutations/assignment/create-rubric.mutation"
import deleteRubricMutation from "@/app/(dashboard)/data/mutations/assignment/delete-rubric.mutation"
import updateRubricMutation from "@/app/(dashboard)/data/mutations/assignment/update-rubric.mutation"
import { RUBRIC_ERROR_MESSAGES } from "@/lib/constants/assignment.constants"
import { RubricItem } from "@/lib/types/assignment.types"
import { useMutation } from "@blitzjs/rpc"
import { useCallback } from "react"

export function useRubricMutations() {
  const [createRubric] = useMutation(createRubricMutation)
  const [updateRubric] = useMutation(updateRubricMutation)
  const [deleteRubric] = useMutation(deleteRubricMutation)

  const handleSave = useCallback(
    async (assignmentId: string, rubricItem: RubricItem) => {
      try {
        await updateRubric({
          assignmentId,
          id: rubricItem.id,
          title: rubricItem.title,
          description: rubricItem.description,
          points: rubricItem.points,
        })
        return { success: true, error: null }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : RUBRIC_ERROR_MESSAGES.SAVE_FAILED
        return { success: false, error: errorMessage }
      }
    },
    [updateRubric]
  )

  const addRubric = useCallback(
    async (assignmentId: string) => {
      if (!assignmentId) return null

      try {
        const newRubric = await createRubric({
          assignmentId,
          title: "",
          description: "",
          points: 1,
        })
        return newRubric as unknown as RubricItem
      } catch (error) {
        return null
      }
    },
    [createRubric]
  )

  const removeRubric = useCallback(
    async (assignmentId: string, rubricId: string) => {
      try {
        await deleteRubric({ assignmentId, id: rubricId })
        return true
      } catch (error) {
        return false
      }
    },
    [deleteRubric]
  )

  return {
    handleSave,
    addRubric,
    removeRubric,
  }
}
