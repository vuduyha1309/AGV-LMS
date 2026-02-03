"use client"

import { RubricFormFields } from "@/app/(dashboard)/components/assignment/form-cards/RubricFormFields"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants/icons.constants"
import { useDebouncedCallback } from "@/lib/hooks/assignment/useDebounce"
import { RubricItem } from "@/lib/types/assignment.types"
import { useEffect, useState } from "react"

interface RubricFormProps {
  rubric: RubricItem
  onUpdate: (updates: Partial<RubricItem>) => void
  onDelete: () => void
  hideDelete?: boolean
  maxScore?: number | null
  totalRubricPoints?: number
}

export function RubricForm({
  rubric,
  onUpdate,
  onDelete,
  hideDelete,
  maxScore,
  totalRubricPoints,
}: RubricFormProps) {
  const [localData, setLocalData] = useState(rubric)

  useEffect(() => {
    setLocalData(rubric)
  }, [rubric])

  const validateAndUpdate = (points: number) => {
    if (!points || points <= 0 || (!maxScore && maxScore !== 0)) return
    const newTotal = (totalRubricPoints || 0) - (rubric.points || 0) + points
    if (newTotal > maxScore) return
    onUpdate({ points })
  }

  const debouncedTitleUpdate = useDebouncedCallback((value: string) => {
    onUpdate({ title: value })
  }, 2000)

  const debouncedDescriptionUpdate = useDebouncedCallback((value: string) => {
    onUpdate({ description: value })
  }, 2000)

  const debouncedPointsUpdate = useDebouncedCallback(validateAndUpdate, 2000)

  const getPointsError = () => {
    if (!maxScore && maxScore !== 0) {
      return "Vui lòng điền điểm của bài tập"
    }

    const newTotal = (totalRubricPoints || 0) - (rubric.points || 0) + (localData.points || 0)
    if (newTotal > maxScore) {
      return `Tổng điểm rubric (${newTotal}) phải nhỏ hơn hoặc bằng điểm của bài tập (${maxScore})`
    }

    return undefined
  }

  if (!rubric.id) {
    return null
  }

  return (
    <div className="flex gap-3 items-end border rounded-lg p-4 bg-white">
      <RubricFormFields
        localData={localData}
        setLocalData={setLocalData}
        onTitleChange={debouncedTitleUpdate}
        onPointsChange={debouncedPointsUpdate}
        onDescriptionChange={debouncedDescriptionUpdate}
        pointsError={getPointsError()}
        maxScore={maxScore}
      />
      <div>
        {!hideDelete && (
          <button
            onClick={onDelete}
            className="h-8 w-10 flex items-center justify-center text-red-500 hover:bg-red-50 rounded transition-colors"
          >
            <ASSIGNMENT_PAGE_ICONS.TRASH className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
