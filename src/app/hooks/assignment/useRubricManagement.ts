import { useRubricMutations } from "@/app/hooks/assignment/useRubricMutations"
import { RubricItem } from "@/lib/types/assignment.types"
import { useCallback, useEffect, useState } from "react"

interface UseRubricManagementProps {
  assignmentId: string | null
  initialRubrics?: RubricItem[]
}

export function useRubricManagement({
  assignmentId,
  initialRubrics = [],
}: UseRubricManagementProps): {
  rubrics: RubricItem[]
  addRubric: () => Promise<void>
  updateRubricField: (id: string, updates: Partial<RubricItem>) => void
  removeRubric: (id: string) => Promise<void>
} {
  const [rubrics, setRubrics] = useState<RubricItem[]>(initialRubrics)

  const {
    addRubric: mutateAddRubric,
    removeRubric: mutateRemoveRubric,
    handleSave,
  } = useRubricMutations()

  useEffect(() => {
    setRubrics(initialRubrics)
  }, [initialRubrics.length])

  const addRubric = async () => {
    if (!assignmentId) return

    const newRubric = await mutateAddRubric(assignmentId)
    if (newRubric && newRubric.id) {
      setRubrics((prev) => [...prev, newRubric])
    }
  }

  const updateRubricField = useCallback(
    (rubricId: string, updates: Partial<RubricItem>) => {
      let updatedRubric: RubricItem | undefined

      setRubrics((prev) =>
        prev.map((r) => {
          if (r.id === rubricId) {
            const updated = { ...r, ...updates }
            updatedRubric = updated
            return updated
          }
          return r
        })
      )

      if (updatedRubric && updatedRubric.id && assignmentId) {
        handleSave(assignmentId, updatedRubric)
      }
    },
    [assignmentId, handleSave]
  )

  const removeRubric = async (rubricId: string) => {
    if (!assignmentId) return
    const success = await mutateRemoveRubric(assignmentId, rubricId)
    if (success) {
      setRubrics((prev) => prev.filter((r) => r.id !== rubricId))
    }
  }

  return {
    rubrics,
    addRubric,
    updateRubricField,
    removeRubric,
  }
}
