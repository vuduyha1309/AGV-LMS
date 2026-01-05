import {
  AssignmentFormCard,
  AssignmentInput,
  AssignmentSelect,
  AssignmentTextarea,
} from "@/app/(dashboard)/components/assignment/form-input"
import { ASSIGNMENT_PAGE_ICONS, ASSIGNMENT_TYPE_OPTIONS } from "@/lib/constants"
import { formatDateToInputValue, parseInputValueToDate } from "@/lib/helpers"
import type { Assignment, AssignmentType, Course } from "@prisma/client"

type FormDataSubset = Pick<
  Assignment,
  | "title"
  | "courseId"
  | "description"
  | "deadline"
  | "maxScore"
  | "assignmentType"
  | "canSubmitLate"
  | "shouldRequireFileUpload"
>

type FormDataKey = keyof FormDataSubset

interface BasicInfoCardProps {
  courses: Pick<Course, "id" | "title">[] | undefined
  isLoading: boolean
  formData: Partial<FormDataSubset>
  onFormChange: (key: FormDataKey, value: FormDataSubset[FormDataKey]) => void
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
        <AssignmentSelect
          label="Khóa học"
          options={(courses ?? []).map((course) => ({
            value: course.id,
            label: course.title,
          }))}
          disabled={Boolean(isLoading)}
          value={formData.courseId ?? ""}
          onChange={(e) => onFormChange("courseId", e.target.value)}
        />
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
        <AssignmentSelect
          label="Loại bài tập"
          options={Object.entries(ASSIGNMENT_TYPE_OPTIONS).map(([value, label]) => ({
            value,
            label,
          }))}
          value={(formData.assignmentType ?? "") as string}
          onChange={(e) => onFormChange("assignmentType", e.target.value as AssignmentType | null)}
        />
        <AssignmentInput
          label="Hạn nộp"
          type="date"
          value={formatDateToInputValue(formData.deadline)}
          onChange={(e) => onFormChange("deadline", parseInputValueToDate(e.target.value))}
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
