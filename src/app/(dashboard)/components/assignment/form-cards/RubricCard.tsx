import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input/AssignmentFormCard"
import { RubricList } from "@/app/(dashboard)/components/assignment/form-input/RubricList"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface RubricCardProps {
  items: Array<{
    id: string
    title: string
    description: string
    points: number
  }>
  onAdd: (item: { id: string; title: string; description: string; points: number }) => void
  onRemove: (id: string) => void
}

export function RubricCard({ items, onAdd, onRemove }: RubricCardProps) {
  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.TRIPLE_CIRCLE} title="Bảng đánh giá (Rubric)">
      <RubricList items={items} totalPoints={100} onAdd={onAdd} onRemove={onRemove} />
    </AssignmentFormCard>
  )
}
