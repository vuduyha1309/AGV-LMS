"use client"

import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { RubricForm } from "@/app/(dashboard)/components/assignment/form-cards/RubricForm"
import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input"
import { Button } from "@/app/components/ui/button"
import { useRubricAutosave, useRubricManagement } from "@/app/hooks/assignment"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import type { FormData, RubricItem } from "@/lib/types/assignment.types"
import { useCallback, useState } from "react"

interface RubricCardProps {
  formData: FormData
  assignmentId: string | null
}

export function RubricCard({ formData, assignmentId }: RubricCardProps) {
  const initialRubrics = formData.rubric || []
  const { rubrics, addRubric, updateRubricField, removeRubric } = useRubricManagement({
    assignmentId,
    initialRubrics,
  })

  const [isAdding, setIsAdding] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleAutosaveError = (error: string) => {
    setErrorMessage(error)
    setShowErrorDialog(true)
  }

  useRubricAutosave({
    rubrics,
    assignmentId,
    onError: handleAutosaveError,
  })

  const handleAddRubric = useCallback(async () => {
    if (!assignmentId) return
    setIsAdding(true)
    try {
      await addRubric()
    } catch (error) {
      console.error(error)
    } finally {
      setIsAdding(false)
    }
  }, [assignmentId, addRubric])

  const handleRemoveRubric = useCallback(
    async (rubricId: string) => {
      await removeRubric(rubricId)
    },
    [removeRubric]
  )

  const handleUpdateRubricField = useCallback(
    (rubricId: string, updates: Partial<RubricItem>) => {
      updateRubricField(rubricId, updates)
    },
    [updateRubricField]
  )

  return (
    <>
      <ErrorDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        message={errorMessage || ""}
      />

      <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.TRIPLE_CIRCLE} title="Bảng đánh giá (Rubric)">
        <div className="space-y-4">
          {rubrics.length > 0 && (
            <div className="space-y-3">
              {rubrics
                .filter((r) => r.id)
                .map((r) => (
                  <RubricForm
                    key={r.id}
                    rubric={r}
                    onUpdate={(updates) => handleUpdateRubricField(r.id, updates)}
                    onDelete={() => handleRemoveRubric(r.id)}
                  />
                ))}
            </div>
          )}

          <Button onClick={handleAddRubric} disabled={isAdding} className="w-full">
            {isAdding ? "Đang thêm..." : `+ Thêm tiêu chí ${rubrics.length > 0 ? "mới" : ""}`}
          </Button>
        </div>
      </AssignmentFormCard>
    </>
  )
}
