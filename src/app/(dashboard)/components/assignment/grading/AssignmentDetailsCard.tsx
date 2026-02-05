"use client"

import { RubricSection } from "@/app/(dashboard)/components/assignment/grading/RubricSection"
import { useExpandableText } from "@/lib/hooks/assignment/useExpandableText"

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
    displayedLines: displayedLinesInstructions,
    collapse: collapseInstructions,
  } = useExpandableText(instructions, { linesPerPage: 10 })

  return (
    <div className="bg-background rounded-[22px] p-6 border border-border space-y-6">
      {/* Assignment Info */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin bài tập</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase">Tên bài tập</label>
            <p className="text-foreground mt-1 border border-gray-200 rounded-lg p-3">
              {assignmentName || "-"}
            </p>
          </div>
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase">Điểm tối đa</label>
            <p className="text-foreground mt-1 border border-gray-200 rounded-lg p-3">
              {maxScore || "-"}
            </p>
          </div>
        </div>
      </div>

      {instructions && (
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-bold text-gray-900 mb-3">Hướng dẫn</h3>
          <p className="text-sm text-foreground whitespace-pre-wrap border border-gray-200 rounded-lg p-3">
            {visibleInstructions}
          </p>
          <div className="flex items-center gap-2 mt-2">
            {hasMoreInstructions && (
              <button
                onClick={loadMoreInstructions}
                className="text-xs font-semibold text-primary hover:text-primary/80"
              >
                Xem thêm
              </button>
            )}
            {displayedLinesInstructions > 10 && (
              <button
                onClick={collapseInstructions}
                className="text-xs font-semibold text-primary hover:text-primary/80"
              >
                Thu gọn
              </button>
            )}
          </div>
        </div>
      )}
      <RubricSection rubric={rubric} />
    </div>
  )
}
