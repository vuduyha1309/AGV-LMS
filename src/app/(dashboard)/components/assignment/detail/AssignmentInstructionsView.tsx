"use client"

import { useExpandableText } from "@/lib/hooks/useExpandableText"

interface AssignmentInstructionsViewProps {
  instructions?: string | null
}

export function AssignmentInstructionsView({ instructions }: AssignmentInstructionsViewProps) {
  const { visibleText, hasMore, loadMore } = useExpandableText(instructions, { linesPerPage: 10 })

  if (!instructions) {
    return null
  }

  return (
    <div>
      <label className="block text-sm font-bold text-gray-900 mb-2">Hướng dẫn</label>
      <p className="text-foreground whitespace-pre-wrap">{visibleText}</p>
      {hasMore && (
        <button
          onClick={loadMore}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 mt-2"
        >
          Xem thêm
        </button>
      )}
    </div>
  )
}
