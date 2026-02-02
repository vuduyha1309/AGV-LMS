"use client"

import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { RubricForm } from "@/app/(dashboard)/components/assignment/form-cards/RubricForm"
import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input"
import { Button } from "@/components/ui/button"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { useRubricAutosave } from "@/lib/hooks/assignment"
import type { FormData, RubricItem } from "@/lib/types/assignment.types"
import { useCallback, useMemo, useState } from "react"
import { v4 as uuidv4 } from "uuid"

interface RubricCardProps {
  formData: FormData
  assignmentId: string | null
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function RubricCard({ formData, assignmentId, onFormChange }: RubricCardProps) {
  const rubrics = useMemo(() => formData.rubric || [], [formData.rubric])
  const [isAdding, setIsAdding] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const totalRubricPoints = useMemo(() => {
    return rubrics.reduce((sum, r) => sum + (r.points || 0), 0)
  }, [rubrics])

  const handleAutosaveError = (error: string) => {
    setErrorMessage(error)
    setShowErrorDialog(true)
  }

  // Auto-save rubrics with debounce
  useRubricAutosave({
    rubrics,
    assignmentId,
    onError: handleAutosaveError,
    maxScore: formData.maxScore,
  })

  const handleAddRubric = useCallback(async () => {
    if (!assignmentId) return
    setIsAdding(true)
    try {
      const newRubric: RubricItem = {
        id: uuidv4(),
        title: "",
        description: "",
        points: 1,
      }
      onFormChange("rubric", [...rubrics, newRubric])
    } finally {
      setIsAdding(false)
    }
  }, [assignmentId, rubrics, onFormChange])

  const handleRemoveRubric = useCallback(
    (rubricId: string) => {
      onFormChange(
        "rubric",
        rubrics.filter((r) => r.id !== rubricId)
      )
    },
    [rubrics, onFormChange]
  )

  const handleUpdateRubricField = useCallback(
    (rubricId: string, updates: Partial<RubricItem>) => {
      const updated = rubrics.map((r) => (r.id === rubricId ? { ...r, ...updates } : r))
      onFormChange("rubric", updated)
    },
    [rubrics, onFormChange]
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
                    hideDelete={rubrics.length === 1}
                    maxScore={formData.maxScore}
                    totalRubricPoints={totalRubricPoints}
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
