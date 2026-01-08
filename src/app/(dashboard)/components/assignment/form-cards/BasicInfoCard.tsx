import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input/AssignmentFormCard"
import { AssignmentInput } from "@/app/(dashboard)/components/assignment/form-input/AssignmentInput"
import { AssignmentSelect } from "@/app/(dashboard)/components/assignment/form-input/AssignmentSelect"
import { AssignmentTextarea } from "@/app/(dashboard)/components/assignment/form-input/AssignmentTextarea"
import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { ASSIGNMENT_PAGE_ICONS, ASSIGNMENT_STATUS, ASSIGNMENT_TYPE_OPTIONS } from "@/lib/constants"
import { formatDateToInputValue, parseInputValueToDate } from "@/lib/helpers"
import type { AssignmentStatus, AssignmentType, Course } from "@prisma/client"
interface BasicInfoCardProps {
  courses: Pick<Course, "id" | "title">[] | undefined
  isLoading: boolean
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function BasicInfoCard({ courses, isLoading, formData, onFormChange }: BasicInfoCardProps) {
  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.FILE_TEXT} title="Thông tin cơ bản">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <AssignmentInput
          label="Tiêu đề bài tập"
          placeholder="Nhập tiêu đề bài tập"
          value={formData.title ?? ""}
          onChange={(e) => onFormChange("title", e.target.value)}
        />
        <div className="w-1/4">
          <AssignmentSelect
            label="Khóa học"
            options={(courses ?? []).map((course) => ({
              value: course.id,
              label: course.title,
            }))}
            disabled={isLoading}
            value={formData.courseId ?? ""}
            onChange={(e) => onFormChange("courseId", e.target.value)}
          />
        </div>
        <div className="w-1/3">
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
          />
        </div>
        <AssignmentInput
          label="Hạn nộp"
          type="date"
          value={formatDateToInputValue(formData.deadline)}
          onChange={(e) => {
            const date = parseInputValueToDate(e.target.value)
            if (date) onFormChange("deadline", date)
          }}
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
