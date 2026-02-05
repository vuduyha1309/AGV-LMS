"use client"

import { AssignmentInput } from "@/app/(dashboard)/components/assignment/form-input"
import { DEFAULT_VALUES } from "@/lib/constants"
import { ASSIGNMENT_VALIDATION } from "@/lib/constants/assignment.constants"
import { RubricItem } from "@/lib/types/assignment.types"

interface RubricFormFieldsProps {
  localData: RubricItem
  setLocalData: (data: RubricItem) => void
  onTitleChange: (value: string) => void
  onPointsChange: (value: number) => void
  onDescriptionChange: (value: string) => void
  pointsError?: string
  maxScore?: number | null
}

export function RubricFormFields({
  localData,
  setLocalData,
  onTitleChange,
  onPointsChange,
  onDescriptionChange,
  pointsError,
}: RubricFormFieldsProps) {
  return (
    <>
      <div className="flex-1">
        <AssignmentInput
          label="Tiêu chí"
          placeholder="Nhập tiêu chí"
          value={localData.title}
          onChange={(e) => {
            setLocalData({ ...localData, title: e.target.value })
            onTitleChange(e.target.value)
          }}
          maxLength={ASSIGNMENT_VALIDATION.RUBRIC_TITLE_MAX_LENGTH}
          required={true}
        />
      </div>
      <div className="flex-1">
        {pointsError && <span className="text-[11px] text-red-500 block mb-1">{pointsError}</span>}
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          Số điểm<span className="text-red-500 ml-1">*</span>
        </label>
        <div className="min-h-[40px]">
          <AssignmentInput
            placeholder="Nhập số điểm"
            type="number"
            min="0"
            max="100"
            value={localData.points || ""}
            onChange={(e) => {
              const value = e.target.value
              if (value === "") {
                setLocalData({ ...localData, points: 0 })
                return
              }
              const points = parseInt(value)
              if (
                !isNaN(points) &&
                points >= DEFAULT_VALUES.MIN_ASSIGNMENT_SCORE &&
                points <= DEFAULT_VALUES.MAX_ASSIGNMENT_SCORE
              ) {
                setLocalData({ ...localData, points })
                if (points > 0) onPointsChange(points)
              }
            }}
          />
        </div>
      </div>
      <div className="flex-1">
        <AssignmentInput
          label="Mô tả"
          placeholder="Nhập mô tả"
          value={localData.description}
          onChange={(e) => {
            setLocalData({ ...localData, description: e.target.value })
            onDescriptionChange(e.target.value)
          }}
          maxLength={ASSIGNMENT_VALIDATION.RUBRIC_DESCRIPTION_MAX_LENGTH}
          required={true}
        />
      </div>
    </>
  )
}
