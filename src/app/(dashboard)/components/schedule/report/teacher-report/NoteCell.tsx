"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { TableCell } from "@/components/ui/table"
import { REPORT_UI_CONFIG } from "@/lib/constants/report.constants"
import { NoteCellProps } from "@/lib/types/report.types"
import { MessageSquare } from "lucide-react"

export const NoteCell = ({ note }: NoteCellProps) => {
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

  const previewText = shouldTruncate
    ? `${note.slice(0, REPORT_UI_CONFIG.NOTE_TRUNCATE_LENGTH)}${REPORT_UI_CONFIG.TRUNCATE_SUFFIX}`
    : note

  return (
    <TableCell className="align-top py-4">
      <div className="flex items-start gap-2 bg-muted/30 p-3 rounded-lg border border-border/40 min-w-[200px] max-w-[250px]">
        <MessageSquare size={14} className="text-muted-foreground mt-0.5 shrink-0" />

        <div className="flex flex-col gap-1 w-full">
          <p className="text-xs text-foreground/90 whitespace-pre-wrap break-words leading-relaxed line-clamp-3">
            {previewText}
          </p>

          {shouldTruncate && (
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-[11px] font-medium text-primary hover:underline self-start mt-1 focus:outline-none flex items-center gap-1">
                  Xem thêm
                </button>
              </DialogTrigger>

              <DialogContent className="max-w-md rounded-[22px]">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <MessageSquare size={18} className="text-primary" />
                    Ghi chú chi tiết
                  </DialogTitle>
                  <DialogDescription>Nội dung ghi chú đầy đủ từ sinh viên.</DialogDescription>
                </DialogHeader>

                <div className="mt-2 p-4 bg-muted/30 rounded-xl border border-border/50 max-h-[60vh] overflow-y-auto">
                  <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                    {note}
                  </p>
                </div>

                <div className="flex justify-end mt-2"></div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>
    </TableCell>
  )
}
