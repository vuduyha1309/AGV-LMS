"use client"

import { AUTOSAVE_MESSAGES } from "@/lib/constants"
import { formatTimeVN } from "@/lib/helpers/format-times"
import { cn } from "@/lib/utils"
import { Cloud, CloudOff, Loader2 } from "lucide-react"

interface AutoSaveIndicatorProps {
  isSaving: boolean
  lastSavedAt: Date | null
  className?: string
}

export function AutoSaveIndicator({ isSaving, lastSavedAt, className }: AutoSaveIndicatorProps) {
  if (isSaving) {
    return (
      <div className={cn("flex items-center gap-2 text-xs text-muted-foreground", className)}>
        <Loader2 className="h-3 w-3 animate-spin" />
        <span>{AUTOSAVE_MESSAGES.SAVING}</span>
      </div>
    )
  }

  if (lastSavedAt) {
    return (
      <div className={cn("flex items-center gap-2 text-xs text-muted-foreground", className)}>
        <Cloud className="h-3 w-3 text-completed" />
        <span>
          {AUTOSAVE_MESSAGES.SAVED} lúc {formatTimeVN(lastSavedAt)}
        </span>
      </div>
    )
  }

  return (
    <div className={cn("flex items-center gap-2 text-xs text-muted-foreground", className)}>
      <CloudOff className="h-3 w-3" />
      <span>Chưa lưu</span>
    </div>
  )
}
