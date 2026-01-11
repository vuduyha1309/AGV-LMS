import {
  AssignmentFormCard,
  AssignmentInput,
  AssignmentSelect,
  AssignmentTextarea,
} from "@/app/(dashboard)/components/assignment/form-input"

import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { ASSIGNMENT_PAGE_ICONS, ASSIGNMENT_STATUS, ASSIGNMENT_TYPE_OPTIONS } from "@/lib/constants"
import type { AssignmentStatus, AssignmentType } from "@prisma/client"

const handleTagsChange = (input: string): string[] => {
  return input
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0)
}

const formatTags = (tags: string[] | undefined): string => {
  return tags?.join(", ") ?? ""
}
interface BasicInfoCardProps {
  isLoading: boolean
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function BasicInfoCard({ formData, onFormChange }: BasicInfoCardProps) {
  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.FILE_TEXT} title="Thông tin cơ bản">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-4">
        <div className="md:col-span-2">
          <AssignmentInput
            label="Tiêu đề bài tập"
            placeholder="Nhập tiêu đề bài tập"
            value={formData.title ?? ""}
            onChange={(e) => onFormChange("title", e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <AssignmentInput
            label="Tags"
            placeholder="Nhập tags (cách nhau bằng dấu phẩy)"
            value={formatTags(formData.tags)}
            onChange={(e) => {
              onFormChange("tags", handleTagsChange(e.target.value))
            }}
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
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="w-1/3">
          <AssignmentSelect
            label="Loại bài tập"
            options={Object.entries(ASSIGNMENT_TYPE_OPTIONS).map(([value, label]) => ({
              value,
              label,
            }))}
            value={(formData.assignmentType ?? "") as string}
            onChange={(e) => {
              const value = e.target.value
              onFormChange("assignmentType", value as AssignmentType)
            }}
            disabled={formData.assignmentStatus === ASSIGNMENT_STATUS.PUBLISHED}
            title={
              formData.assignmentStatus === ASSIGNMENT_STATUS.PUBLISHED
                ? "Không thể thay đổi loại bài tập khi bài tập đã được công khai"
                : undefined
            }
          />
        </div>
        <AssignmentInput
          label="Thời lượng (phút)"
          type="number"
          value={String(formData.duration ?? "")}
          onChange={(e) =>
            onFormChange("duration", e.target.value ? parseInt(e.target.value, 10) : 0)
          }
        />
        <AssignmentInput
          label="Điểm tối đa"
          type="number"
          value={String(formData.maxScore ?? "")}
          onChange={(e) =>
            onFormChange("maxScore", e.target.value ? parseInt(e.target.value, 10) : 0)
          }
        />
      </div>
    </AssignmentFormCard>
  )
}
