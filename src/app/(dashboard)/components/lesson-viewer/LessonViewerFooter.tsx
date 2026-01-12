"use client"

import { Button } from "@/app/components/ui/button"
import { LESSON_VIEWER_LABELS } from "@/lib/constants"
import { ChevronLeft, ChevronRight, Download, HelpCircle } from "lucide-react"

interface LessonViewerFooterProps {
  onPrevious: () => void
  onNext: () => void
  hasPrevious: boolean
  hasNext: boolean
}

export function LessonViewerFooter({
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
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

      {/* Center Actions */}
      <div className="hidden sm:flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10 text-muted-foreground hover:text-primary hover:bg-primary/5"
        >
          <Download className="h-4 w-4" />
        </Button>
        <div className="h-8 w-px bg-border" />
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10 text-muted-foreground hover:text-primary hover:bg-primary/5"
        >
          <HelpCircle className="h-4 w-4" />
        </Button>
      </div>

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
    </footer>
  )
}
