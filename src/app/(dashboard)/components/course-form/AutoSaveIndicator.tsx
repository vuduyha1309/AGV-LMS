"use client"

import { SaveStatus } from "@/app/hooks/common"
import { AUTOSAVE_MESSAGES, SAVE_STATUS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"

interface AutoSaveIndicatorProps {
  status: SaveStatus
  lastSavedAt?: Date | null
  className?: string
}

/**
 * Component hiển thị trạng thái auto-save.
 */
export function AutoSaveIndicator({ status, lastSavedAt, className }: AutoSaveIndicatorProps) {
  // Don't show anything when idle
  if (status === SAVE_STATUS.IDLE) {
    return null
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className={cn("flex items-center gap-2 text-sm transition-all duration-300", className)}>
      {status === SAVE_STATUS.SAVING && (
        <>
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          <span className="text-muted-foreground">{AUTOSAVE_MESSAGES.SAVING}</span>
        </>
      )}

      {status === SAVE_STATUS.SAVED && (
        <>
          <CheckCircle className="h-4 w-4 text-green-500" />
          <span className="text-green-600">
            {lastSavedAt
              ? AUTOSAVE_MESSAGES.SAVED_AT(formatTime(lastSavedAt))
              : AUTOSAVE_MESSAGES.SAVED}
          </span>
        </>
      )}

      {status === SAVE_STATUS.ERROR && (
        <>
          <AlertCircle className="h-4 w-4 text-destructive" />
          <span className="text-destructive">{AUTOSAVE_MESSAGES.ERROR}</span>
        </>
      )}
    </div>
  )
}
