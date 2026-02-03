import { AssignmentInput } from "@/app/(dashboard)/components/assignment/form-input/AssignmentInput"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { useState } from "react"

interface RubricItem {
  id: string
  title: string
  description: string
  points: number
}

interface RubricListProps {
  items: RubricItem[]
  totalPoints?: number
  onAdd: (item: RubricItem) => void
  onRemove: (id: string) => void
}

export function RubricList({ items = [], totalPoints = 0, onAdd, onRemove }: RubricListProps) {
  const [formData, setFormData] = useState({ title: "", description: "", points: 0 as number })

  const handleAdd = () => {
    if (formData.title && formData.points > 0) {
      onAdd({
        id: Date.now().toString(),
        ...formData,
      })
      setFormData({ title: "", description: "", points: 0 })
    }
  }

  return (
    <div className="space-y-4">
      <div className="text-sm font-medium text-gray-600">
        Tổng điểm: {totalPoints}/{(items || []).reduce((sum, item) => sum + item.points, 0)}
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="border rounded-[22px] p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center px-2 py-0.5 text-xs font-semibold bg-input-bg border border-search-border rounded-full text-search-text min-w-fit">
                  {item.points} điểm
                </span>
                <button
                  onClick={() => onRemove(item.id)}
                  className="p-1 rounded-full transition-colors"
                >
                  <ASSIGNMENT_PAGE_ICONS.X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 items-end border-2 border-dashed border-gray-200 p-4 rounded-[14px]">
        <div className="flex-1">
          <AssignmentInput
            placeholder="Tiêu chí"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>
        <div className="flex-1">
          <AssignmentInput
            placeholder="Số điểm"
            type="number"
            value={formData.points || ""}
            onChange={(e) =>
              setFormData({ ...formData, points: e.target.value ? parseInt(e.target.value) : 0 })
            }
          />
        </div>
        <div className="flex-1">
          <AssignmentInput
            placeholder="Mô tả"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>
        <div>
          <button
            onClick={handleAdd}
            className="h-8 w-10 flex items-center justify-center bg-primary hover:bg-primary/90 text-white rounded-[18px] transition-colors"
          >
            <ASSIGNMENT_PAGE_ICONS.PLUS className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
