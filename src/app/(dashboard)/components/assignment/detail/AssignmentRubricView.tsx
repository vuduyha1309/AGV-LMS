"use client"

import { EmptyState } from "@/components/shared/empty-state"
import { ANSWER_DISPLAY_COLORS } from "@/lib/constants"

interface RubricItem {
  id: string
  title: string
  description: string
  points: number
}

interface AssignmentRubricViewProps {
  rubric?: RubricItem[] | string | null
}

export function AssignmentRubricView({ rubric }: AssignmentRubricViewProps) {
  if (!rubric) {
    return <EmptyState variant="assignment" title="Chưa có tiêu chí đánh giá" size="sm" />
  }

  let rubricItems: RubricItem[] = []

  try {
    // Parse rubric if it's a JSON object or already an object
    if (typeof rubric === "string") {
      rubricItems = JSON.parse(rubric)
    } else if (Array.isArray(rubric)) {
      rubricItems = rubric
    }
  } catch {
    return null
  }

  if (!Array.isArray(rubricItems) || rubricItems.length === 0) {
    return null
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-bold text-gray-900">Tiêu chí đánh giá</label>
      <div className="space-y-3">
        {rubricItems.map((item) => (
          <div
            key={item.id}
            className={`border-l-4 ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.border.replace(
              "border-",
              "border-l-"
            )} pl-4 py-3 space-y-2`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div>
                  <span className="text-xs font-bold text-gray-600 uppercase">Tên tiêu chí</span>
                  <h4 className="font-semibold text-foreground">{item.title}</h4>
                </div>
              </div>
              <div className="text-right whitespace-nowrap">
                <span
                  className={`inline-block ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.badge} px-3 py-1 rounded text-sm font-semibold`}
                >
                  {item.points} điểm
                </span>
              </div>
            </div>
            <div>
              <span className="text-xs font-bold text-gray-600 uppercase">Mô tả</span>
              <p className="text-sm text-foreground mt-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
