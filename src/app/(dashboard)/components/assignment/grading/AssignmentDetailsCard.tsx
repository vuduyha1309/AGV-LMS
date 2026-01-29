"use client"

import { useExpandableText } from "@/lib/hooks/useExpandableText"

interface RubricItem {
  id: string
  title: string
  description: string
  points: number
}

interface AssignmentDetailsCardProps {
  assignmentName: string
  maxScore: number
  instructions?: string | null
  rubric?: unknown
}

export function AssignmentDetailsCard({
  assignmentName,
  maxScore,
  instructions,
  rubric,
}: AssignmentDetailsCardProps) {
  const {
    visibleText: visibleInstructions,
    hasMore: hasMoreInstructions,
    loadMore: loadMoreInstructions,
  } = useExpandableText(instructions, { linesPerPage: 10 })

  let rubricItems: RubricItem[] = []

  if (rubric) {
    try {
      if (typeof rubric === "string") {
        rubricItems = JSON.parse(rubric)
      } else if (Array.isArray(rubric)) {
        rubricItems = rubric
      }
    } catch {
      // Ignore parse errors
    }
  }

  return (
    <div className="bg-background rounded-[22px] p-6 border border-border space-y-6">
      {/* Assignment Info */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin bài tập</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase">Tên bài tập</label>
            <p className="text-foreground mt-1">{assignmentName || "-"}</p>
          </div>
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase">Điểm tối đa</label>
            <p className="text-foreground mt-1">{maxScore || "-"}</p>
          </div>
        </div>
      </div>

      {/* Instructions */}
      {instructions && (
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-bold text-gray-900 mb-3">Hướng dẫn</h3>
          <p className="text-sm text-foreground whitespace-pre-wrap">{visibleInstructions}</p>
          {hasMoreInstructions && (
            <button
              onClick={loadMoreInstructions}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 mt-2"
            >
              Xem thêm
            </button>
          )}
        </div>
      )}

      {/* Rubric */}
      {rubricItems.length > 0 && (
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-bold text-gray-900 mb-4">Tiêu chí đánh giá</h3>
          <div className="space-y-3">
            {rubricItems.map((item) => (
              <div key={item.id} className="border-l-4 border-blue-500 pl-4 py-2 space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div>
                      <span className="text-xs font-bold text-gray-600 uppercase">
                        Tên tiêu chí
                      </span>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                    </div>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm font-semibold">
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
      )}
    </div>
  )
}
