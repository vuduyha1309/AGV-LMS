import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input/AssignmentFormCard"
import { AssignmentTextarea } from "@/app/(dashboard)/components/assignment/form-input/AssignmentTextarea"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface InstructionsCardProps {
  instructions: string
  onInstructionsChange: (value: string) => void
}

export function InstructionsCard({ instructions, onInstructionsChange }: InstructionsCardProps) {
  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.TRIPLE_CIRCLE} title="Hướng dẫn chi tiết">
      <AssignmentTextarea
        label="Hướng dẫn cho học sinh"
        placeholder="nhập hướng dẫn cho học sinh"
        rows={2}
        value={instructions}
        onChange={(e) => onInstructionsChange(e.target.value)}
      />
    </AssignmentFormCard>
  )
}
