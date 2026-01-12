import {
  AssignmentFormCard,
  AssignmentTextarea,
} from "@/app/(dashboard)/components/assignment/form-input"
import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface InstructionsCardProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function InstructionsCard({ formData, onFormChange }: InstructionsCardProps) {
  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.TRIPLE_CIRCLE} title="Hướng dẫn chi tiết">
      <AssignmentTextarea
        label="Hướng dẫn cho học sinh"
        placeholder="nhập hướng dẫn cho học sinh"
        rows={6}
        value={formData.instructions}
        onChange={(e) => onFormChange("instructions", e.target.value)}
      />
    </AssignmentFormCard>
  )
}
