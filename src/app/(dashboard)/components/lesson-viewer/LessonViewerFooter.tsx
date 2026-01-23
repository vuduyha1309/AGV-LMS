"use client"

import { Button } from "@/components/ui/button"
import { LESSON_VIEWER_LABELS } from "@/lib/constants"
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"

interface LessonViewerFooterProps {
  onPrevious: () => void
  onNext: () => void
  hasPrevious: boolean
  hasNext: boolean
  onToggleCollapse: () => void
}

export function LessonViewerFooter({
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
  onToggleCollapse,
}: LessonViewerFooterProps) {
  return (
    <footer className="h-20 bg-card border-t border-border px-8 flex items-center justify-between shrink-0 shadow-[0_-10px_20px_-5px_hsl(var(--foreground)/0.05)]">
      {/* Previous Button */}
      <Button
        variant="ghost"
        className="font-black uppercase tracking-widest text-[10px] gap-2 h-10"
        onClick={onPrevious}
        disabled={!hasPrevious}
      >
        <ChevronLeft className="h-4 w-4" />
        {LESSON_VIEWER_LABELS.FOOTER.PREVIOUS}
      </Button>

      {/* Next Button */}
      <Button
        variant="default"
        className="font-black uppercase tracking-widest text-[10px] gap-2 h-10 px-8 bg-foreground text-background rounded-full hover:bg-foreground/90"
        onClick={onNext}
        disabled={!hasNext}
      >
        {LESSON_VIEWER_LABELS.FOOTER.NEXT}
        <ChevronRight className="h-4 w-4" />
      </Button>

      {/* Collapse Button */}
      <Button
        variant="secondary"
        size="icon"
        className="absolute left-1/2 -translate-x-1/2 h-8 w-8 rounded-full text-muted-foreground hover:bg-muted"
        onClick={onToggleCollapse}
        title={LESSON_VIEWER_LABELS.FOOTER.COLLAPSE}
      >
        <ChevronDown className="h-4 w-4" />
      </Button>
    </footer>
  )
}
