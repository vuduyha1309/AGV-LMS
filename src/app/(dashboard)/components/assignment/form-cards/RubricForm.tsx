"use client"

import { AssignmentInput } from "@/app/(dashboard)/components/assignment/form-input"
import { ASSIGNMENT_VALIDATION } from "@/lib/constants/assignment.constants"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants/icons.constants"
import { RubricItem } from "@/lib/types/assignment.types"
import { useEffect, useState } from "react"

interface RubricFormProps {
  rubric: RubricItem
  onUpdate: (updates: Partial<RubricItem>) => void
  onDelete: () => void
  hideDelete?: boolean
}

export function RubricForm({ rubric, onUpdate, onDelete, hideDelete }: RubricFormProps) {
  const [localData, setLocalData] = useState(rubric)

  useEffect(() => {
    setLocalData(rubric)
  }, [rubric])

  const handleTitleChange = (value: string) => {
    setLocalData((prev) => ({ ...prev, title: value }))
    onUpdate({ title: value })
  }

  const handleDescriptionChange = (value: string) => {
    setLocalData((prev) => ({ ...prev, description: value }))
    onUpdate({ description: value })
  }

  const handlePointsChange = (value: string) => {
    const points = value ? parseInt(value) : null
    setLocalData((prev) => ({ ...prev, points: points || 0 }))
    if (points && points > 0) {
      onUpdate({ points })
    }
  }

  if (!rubric.id) {
    return null
  }

  return (
    <div className="flex gap-3 items-end border rounded-lg p-4 bg-white">
      <div className="flex-1">
        <AssignmentInput
          label="Tiêu chí"
          placeholder="Nhập tiêu chí"
          value={localData.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          maxLength={ASSIGNMENT_VALIDATION.RUBRIC_TITLE_MAX_LENGTH}
        />
      </div>
      <div className="flex-1">
        <label className="block text-xs font-semibold text-gray-600 mb-1">Số điểm</label>
        <AssignmentInput
          placeholder="Nhập số điểm"
          type="number"
          value={localData.points || ""}
          onChange={(e) => handlePointsChange(e.target.value)}
        />
      </div>
      <div className="flex-1">
        <AssignmentInput
          label="Mô tả"
          placeholder="Nhập mô tả"
          value={localData.description}
          onChange={(e) => handleDescriptionChange(e.target.value)}
          maxLength={ASSIGNMENT_VALIDATION.RUBRIC_DESCRIPTION_MAX_LENGTH}
        />
      </div>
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
