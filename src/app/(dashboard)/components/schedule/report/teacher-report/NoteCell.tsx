"use client"

import { TableCell } from "@/components/ui/table"
import { REPORT_UI_CONFIG } from "@/lib/constants/report.constants"
import { NoteCellProps } from "@/lib/types/report.types"
import { MessageSquare } from "lucide-react"
import { useState } from "react"

export const NoteCell = ({ note }: NoteCellProps) => {
  const [isExpanded, setIsExpanded] = useState(false)

  if (!note) {
    return (
      <TableCell className="align-top py-4">
        <span className="text-[10px] text-muted-foreground/40 italic pl-2">
          {REPORT_UI_CONFIG.EMPTY_NOTE}
        </span>
      </TableCell>
    )
  }

  const shouldTruncate = note.length > REPORT_UI_CONFIG.NOTE_TRUNCATE_LENGTH

  const displayNote =
    isExpanded || !shouldTruncate
      ? note
      : `${note.slice(0, REPORT_UI_CONFIG.NOTE_TRUNCATE_LENGTH)}${REPORT_UI_CONFIG.TRUNCATE_SUFFIX}`

  return (
    <TableCell className="align-top py-4">
      <div className="flex items-start gap-2 bg-muted/30 p-3 rounded-lg border border-border/40 min-w-[200px]">
        <MessageSquare size={14} className="text-muted-foreground mt-0.5 shrink-0" />
        <div className="flex flex-col gap-1 w-full">
          <p className="text-xs text-foreground/90 whitespace-pre-wrap break-words leading-relaxed">
            {displayNote}
          </p>

          {shouldTruncate && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-[11px] font-medium text-primary hover:underline self-start mt-1 focus:outline-none"
            >
              {isExpanded ? "Thu gọn" : "Xem thêm"}
            </button>
          )}
        </div>
      </div>
    </TableCell>
  )
}
