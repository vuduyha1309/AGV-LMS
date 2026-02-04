"use client"

import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { Button } from "@/components/ui/button"
import { LESSON_TYPE_ICONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"

export function LessonViewerFooter() {
  const {
    hasPrevious,
    hasNext,
    handlePrevious,
    handleCompleteAndNext,
    toggleFooter,
    isStudent,
    isCompleted,
    isCompleting,
    isAssignment,
  } = useLessonViewerContext()

  const getNextButtonConfig = () => {
    // Assignment or Teacher: standard Next
    if (isAssignment || !isStudent) {
      return {
        label: LESSON_VIEWER_LABELS.FOOTER.NEXT,
        icon: <ChevronRight className="h-4 w-4" />,
        disabled: !hasNext,
      }
    }

    // Student + Non-Assignment
    if (isCompleting) {
      return {
        label: LESSON_VIEWER_LABELS.FOOTER.COMPLETING,
        icon: null,
        disabled: true,
      }
    }

    if (isCompleted) {
      return {
        label: LESSON_VIEWER_LABELS.FOOTER.COMPLETED_NEXT,
        icon: <LESSON_TYPE_ICONS.CHECK_COMPLETE className="h-4 w-4" />,
        disabled: !hasNext,
      }
    }

    // Not completed yet
    return {
      label: LESSON_VIEWER_LABELS.FOOTER.COMPLETE_AND_NEXT,
      icon: <ChevronRight className="h-4 w-4" />,
      disabled: false,
    }
  }

  const nextButtonConfig = getNextButtonConfig()

  return (
    <footer className="h-20 bg-card border-t border-border px-8 flex items-center justify-between shrink-0">
      {/* Previous Button */}
      <Button
        variant="ghost"
        className="font-black uppercase tracking-widest text-[10px] gap-2 h-10"
        onClick={handlePrevious}
        disabled={!hasPrevious}
      >
        <ChevronLeft className="h-4 w-4" />
        {LESSON_VIEWER_LABELS.FOOTER.PREVIOUS}
      </Button>

      {/* Next / Complete Button */}
      <Button
        variant="default"
        className="font-black uppercase tracking-widest text-[10px] gap-2 h-10 px-8 bg-foreground text-background rounded-full hover:bg-foreground/90 disabled:opacity-50"
        onClick={handleCompleteAndNext}
        disabled={nextButtonConfig.disabled}
      >
        {nextButtonConfig.label}
        {nextButtonConfig.icon}
      </Button>

      {/* Collapse Button */}
      <Button
        variant="secondary"
        size="icon"
        className="absolute left-1/2 -translate-x-1/2 h-8 w-8 rounded-full text-muted-foreground hover:bg-muted"
        onClick={toggleFooter}
        title={LESSON_VIEWER_LABELS.FOOTER.COLLAPSE}
      >
        <ChevronDown className="h-4 w-4" />
      </Button>
    </footer>
  )
}
