"use client"

import { useExpandableText } from "@/lib/hooks/useExpandableText"

interface AssignmentInstructionsViewProps {
  instructions?: string | null
}

export function AssignmentInstructionsView({ instructions }: AssignmentInstructionsViewProps) {
  const { visibleText, hasMore, loadMore, displayedLines, collapse } = useExpandableText(
    instructions,
    { linesPerPage: 10 }
  )

  if (!instructions) {
    return null
  }

  return (
    <div>
      <label className="block text-sm font-bold text-gray-900 mb-2">Hướng dẫn</label>
      <p className="text-foreground whitespace-pre-wrap border border-gray-200 rounded-lg p-3">
        {visibleText}
      </p>
      <div className="flex items-center gap-2 mt-2">
        {hasMore && (
          <button
            onClick={loadMore}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            Xem thêm
          </button>
        )}
        {displayedLines > 10 && (
          <button
            onClick={collapse}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            Thu gọn
          </button>
        )}
      </div>
    </div>
  )
}
