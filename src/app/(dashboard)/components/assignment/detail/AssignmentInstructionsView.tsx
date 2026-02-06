"use client"

import { EmptyState } from "@/components/shared/empty-state"
import { LINK_COLORS } from "@/lib/constants"
import { useExpandableText } from "@/lib/hooks/assignment/useExpandableText"

interface AssignmentInstructionsViewProps {
  instructions?: string | null
}

export function AssignmentInstructionsView({ instructions }: AssignmentInstructionsViewProps) {
  const { visibleText, hasMore, loadMore, displayedLines, collapse } = useExpandableText(
    instructions,
    { linesPerPage: 10 }
  )

  if (!instructions) {
    return <EmptyState variant="assignment" title="Chưa có hướng dẫn" size="sm" />
  }

  return (
    <div>
      <label className="block text-sm font-bold text-gray-900 mb-2">Hướng dẫn</label>
      <p className="text-foreground whitespace-pre-wrap border border-gray-200 rounded-lg p-3">
        {visibleText}
      </p>
      <div className="flex items-center gap-2 mt-2">
        {hasMore && (
          <button onClick={loadMore} className={`text-xs font-semibold ${LINK_COLORS.PRIMARY}`}>
            Xem thêm
          </button>
        )}
        {displayedLines > 10 && (
          <button onClick={collapse} className={`text-xs font-semibold ${LINK_COLORS.PRIMARY}`}>
            Thu gọn
          </button>
        )}
      </div>
    </div>
  )
}
