import {
  AssignmentFormCard,
  AssignmentInput,
  AssignmentSelect,
  AssignmentTextarea,
  TagsInput,
} from "@/app/(dashboard)/components/assignment/form-input"

import { ASSIGNMENT_PAGE_ICONS, ASSIGNMENT_STATUS, DEFAULT_VALUES } from "@/lib/constants"
import { ASSIGNMENT_VALIDATION_ERRORS } from "@/lib/constants/assignment-validation"
import { ASSIGNMENT_VALIDATION } from "@/lib/constants/assignment.constants"
import type { FormData } from "@/lib/types/assignment.types"
import type { AssignmentStatus } from "@prisma/client"

interface BasicInfoCardProps {
  isLoading: boolean
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function BasicInfoCard({ formData, onFormChange }: BasicInfoCardProps) {
  // Validation logic for maxScore
  const isPublished = formData.assignmentStatus === ASSIGNMENT_STATUS.PUBLISHED
  const maxScoreError =
    isPublished && formData.maxScore && (formData.maxScore < 1 || formData.maxScore > 100)
      ? ASSIGNMENT_VALIDATION_ERRORS.maxScoreInvalid
      : undefined

  const handleMaxScoreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value === "") {
      onFormChange("maxScore", DEFAULT_VALUES.MIN_ASSIGNMENT_SCORE)
      return
    }

    const numValue = parseInt(value, 10)
    if (!isNaN(numValue) && numValue >= 1 && numValue <= DEFAULT_VALUES.MAX_ASSIGNMENT_SCORE) {
      onFormChange("maxScore", numValue)
    }
  }

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value === "") {
      onFormChange("duration", 0)
      return
    }

    const numValue = parseInt(value, 10)
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 180) {
      onFormChange("duration", numValue)
    }
  }

  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.FILE_TEXT} title="Thông tin cơ bản">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-4">
        <div className="md:col-span-2">
          <AssignmentInput
            label="Tiêu đề bài tập"
            placeholder="Nhập tiêu đề bài tập"
            value={formData.title ?? ""}
            onChange={(e) => onFormChange("title", e.target.value)}
            maxLength={ASSIGNMENT_VALIDATION.TITLE_MAX_LENGTH}
            required={isPublished}
          />
        </div>
        <div className="md:col-span-2">
          <TagsInput
            label="Tags"
            placeholder="Nhập tag và bấm Tab hoặc Enter"
            value={formData.tags ?? []}
            onChange={(tags) => onFormChange("tags", tags)}
          />
        </div>
        <div className="md:col-span-2">
          <AssignmentSelect
            label="Trạng thái"
            options={[
              { value: ASSIGNMENT_STATUS.DRAFT, label: "Bản nháp" },
              { value: ASSIGNMENT_STATUS.PUBLISHED, label: "Công khai" },
            ]}
            value={(formData.assignmentStatus ?? ASSIGNMENT_STATUS.DRAFT) as string}
            onChange={(e) => {
              const value = e.target.value
              onFormChange("assignmentStatus", value as AssignmentStatus)
            }}
          />
        </div>
      </div>

      <div className="mb-4">
        <AssignmentTextarea
          label="Mô tả ngắn"
          placeholder="Nhập mô tả ngắn về bài tập"
          rows={2}
          value={formData.description ?? ""}
          onChange={(e) => onFormChange("description", e.target.value)}
          maxLength={ASSIGNMENT_VALIDATION.DESCRIPTION_MAX_LENGTH}
          required={isPublished}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AssignmentInput
          label="Thời lượng (phút) - tối đa 180 phút"
          type="number"
          min="0"
          max="180"
          value={String(formData.duration ?? "")}
          onChange={handleDurationChange}
          required={isPublished}
        />
        <AssignmentInput
          label="Điểm tối đa (0-100)"
          type="number"
          min="1"
          max="100"
          value={String(formData.maxScore ?? "")}
          onChange={handleMaxScoreChange}
          error={maxScoreError}
          required={isPublished}
        />
      </div>
    </AssignmentFormCard>
  )
}
