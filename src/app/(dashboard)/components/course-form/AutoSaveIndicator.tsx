"use client"

import { SaveStatus } from "@/lib/hooks/common"
import { AUTOSAVE_MESSAGES, SAVE_STATUS } from "@/lib/constants"
import { formatTimeVN } from "@/lib/helpers/format-times"
import { cn } from "@/lib/utils"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"

interface AutoSaveIndicatorProps {
  status: SaveStatus
  lastSavedAt?: Date | null
  className?: string
}

//Component to show auto-save status
export function AutoSaveIndicator({ status, lastSavedAt, className }: AutoSaveIndicatorProps) {
  // Don't show anything when idle
  if (status === SAVE_STATUS.IDLE) {
    return null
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
          <CheckCircle className="h-4 w-4 text-completed" />
          <span className="text-completed">
            {lastSavedAt
              ? AUTOSAVE_MESSAGES.SAVED_AT(formatTimeVN(lastSavedAt))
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
