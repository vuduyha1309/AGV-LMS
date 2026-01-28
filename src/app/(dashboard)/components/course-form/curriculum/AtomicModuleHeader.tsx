"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CURRICULUM_LABELS, VALIDATION_LIMITS } from "@/lib/constants"
import { ArrowDown, ArrowUp, Loader2, Trash2 } from "lucide-react"

interface AtomicModuleHeaderProps {
  moduleTitle: string
  moduleIndex: number
  isFirst: boolean
  isLast: boolean
  isUpdating: boolean
  isDeleting: boolean
  onMoveUp: () => Promise<void>
  onMoveDown: () => Promise<void>
  onTitleBlur: (e: React.FocusEvent<HTMLInputElement>) => Promise<void>
  onDelete: () => Promise<void>
}

export function AtomicModuleHeader({
  moduleTitle,
  moduleIndex,
  isFirst,
  isLast,
  isUpdating,
  isDeleting,
  onMoveUp,
  onMoveDown,
  onTitleBlur,
  onDelete,
}: AtomicModuleHeaderProps) {
  return (
    <div className="bg-card px-4 py-4 md:px-8 md:py-6 flex items-start md:items-center justify-between border-b border-border/60 gap-4">
      <div className="flex items-start md:items-center gap-3 md:gap-6 flex-1">
        {/* Move Controls */}
        <div className="sm:flex flex-row gap-1 text-muted-foreground/20 group-hover:text-muted-foreground/50 transition-colors">
          <div>
            <button
              type="button"
              className="hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed"
              onClick={onMoveUp}
              disabled={isFirst}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
          <div>
            <button
              type="button"
              className="hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed"
              onClick={onMoveDown}
              disabled={isLast}
            >
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">
            {CURRICULUM_LABELS.MODULE_PREFIX} {String(moduleIndex).padStart(2, "0")}
            {isUpdating && <Loader2 className="w-3 h-3 inline ml-2 animate-spin" />}
          </span>
          <Input
            defaultValue={moduleTitle}
            onBlur={onTitleBlur}
            className="text-base md:text-lg font-bold border-none px-0 h-auto focus-visible:ring-0 shadow-none hover:bg-muted/30 rounded-lg transition-colors w-full"
            minLength={VALIDATION_LIMITS.MODULE.TITLE_MIN}
            maxLength={VALIDATION_LIMITS.MODULE.TITLE_MAX}
          />
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        type="button"
        onClick={onDelete}
        disabled={isDeleting}
        className="h-9 w-9 rounded-xl text-destructive/50 hover:text-destructive hover:bg-destructive/10 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
      >
        {isDeleting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
      </Button>
    </div>
  )
}
