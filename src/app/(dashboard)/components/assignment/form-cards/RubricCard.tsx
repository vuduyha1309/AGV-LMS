import { AssignmentFormCard, RubricList } from "@/app/(dashboard)/components/assignment/form-input"
import type { FormData, RubricItem } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface RubricCardProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function RubricCard({ formData, onFormChange }: RubricCardProps) {
  const rubricItems = formData.rubric || []

  const handleAddRubric = (item: RubricItem) => {
    const updated = [...rubricItems, item]
    onFormChange("rubric", updated as FormData["rubric"])
  }

  const handleRemoveRubric = (id: string) => {
    const updated = rubricItems.filter((item) => item.id !== id)
    onFormChange("rubric", updated as FormData["rubric"])
  }

  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.TRIPLE_CIRCLE} title="Bảng đánh giá (Rubric)">
      <RubricList
        items={rubricItems}
        totalPoints={formData.maxScore || 100}
        onAdd={handleAddRubric}
        onRemove={handleRemoveRubric}
      />
    </AssignmentFormCard>
  )
}
