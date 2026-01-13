"use client"

import { Button } from "@/app/components/ui/button"
import { LOCK_REASONS, LockReason, PROGRESS_MESSAGES } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Lock } from "lucide-react"

interface LockedOverlayProps {
  reason?: LockReason
  previousTitle?: string
  className?: string
  showButton?: boolean
  onPreviousClick?: () => void
}

export function LockedOverlay({
  reason,
  previousTitle,
  className,
  showButton = true,
  onPreviousClick,
}: LockedOverlayProps) {
  const getMessage = () => {
    switch (reason) {
      case LOCK_REASONS.PREVIOUS_LESSON_INCOMPLETE:
        return PROGRESS_MESSAGES.LESSON_LOCKED
      case LOCK_REASONS.PREVIOUS_MODULE_INCOMPLETE:
        return PROGRESS_MESSAGES.MODULE_LOCKED
      default:
        return PROGRESS_MESSAGES.LESSON_LOCKED
    }
  }

  return (
    <div
      className={cn(
        "absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 rounded-xl",
        className
      )}
    >
      <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
        <Lock className="h-6 w-6 text-muted-foreground" />
      </div>
      <p className="text-sm font-medium text-muted-foreground text-center px-4">{getMessage()}</p>
      {previousTitle && (
        <p className="text-xs text-muted-foreground mt-1 text-center px-4">
          {PROGRESS_MESSAGES.COMPLETE_PREVIOUS} {previousTitle} {PROGRESS_MESSAGES.TO_UNLOCK}
        </p>
      )}
      {showButton && onPreviousClick && (
        <Button variant="outline" size="sm" className="mt-4" onClick={onPreviousClick}>
          Đến bài trước
        </Button>
      )}
    </div>
  )
}
