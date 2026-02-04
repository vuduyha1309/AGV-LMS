import {
  AssignmentFormCard,
  AssignmentTextarea,
} from "@/app/(dashboard)/components/assignment/form-input"
import { ASSIGNMENT_PAGE_ICONS, ASSIGNMENT_STATUS } from "@/lib/constants"
import { ASSIGNMENT_VALIDATION } from "@/lib/constants/assignment.constants"
import type { FormData } from "@/lib/types/assignment.types"

interface InstructionsCardProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function InstructionsCard({ formData, onFormChange }: InstructionsCardProps) {
  const isPublished = formData.assignmentStatus === ASSIGNMENT_STATUS.PUBLISHED

  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.TRIPLE_CIRCLE} title="Hướng dẫn chi tiết">
      <AssignmentTextarea
        label="Hướng dẫn cho học sinh"
        placeholder="nhập hướng dẫn cho học sinh"
        rows={6}
        value={formData.instructions}
        onChange={(e) => onFormChange("instructions", e.target.value)}
        maxLength={ASSIGNMENT_VALIDATION.INSTRUCTIONS_MAX_LENGTH}
        required={isPublished}
      />
    </AssignmentFormCard>
  )
}
