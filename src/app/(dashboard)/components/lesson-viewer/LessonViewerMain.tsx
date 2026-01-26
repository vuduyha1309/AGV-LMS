"use client"

import { LessonContent } from "@/app/(dashboard)/components/lesson-viewer/LessonContent"
import { LessonViewerFooter } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerFooter"
import { Button } from "@/components/ui/button"
import { LESSON_VIEWER_LABELS } from "@/lib/constants"
import { LessonDetail } from "@/lib/types/course.types"
import { ChevronUp } from "lucide-react"

interface LessonViewerMainProps {
  currentLesson: LessonDetail
  currentIndex: number
  totalLessons: number
  isCompleting: boolean
  isFooterVisible: boolean
  isAtBottom: boolean
  hasPrevious: boolean
  hasNext: boolean
  bottomRef: (node: HTMLDivElement | null) => void
  onComplete: () => Promise<void>
  onViewDiscussion: () => void
  onStartAssignment: () => void
  onPrevious: () => void
  onNext: () => void
  onToggleFooter: () => void
}

export function LessonViewerMain({
  currentLesson,
  currentIndex,
  totalLessons,
  isCompleting,
  isFooterVisible,
  isAtBottom,
  hasPrevious,
  hasNext,
  bottomRef,
  onComplete,
  onViewDiscussion,
  onStartAssignment,
  onPrevious,
  onNext,
  onToggleFooter,
}: LessonViewerMainProps) {
  return (
    <main className="flex-1 flex flex-col bg-muted/30 relative overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <LessonContent
          lesson={currentLesson}
          lessonIndex={currentIndex + 1}
          totalLessons={totalLessons}
          onComplete={onComplete}
          isCompleting={isCompleting}
          onViewDiscussion={onViewDiscussion}
          onStartAssignment={onStartAssignment}
        />
        {/* Scroll bottom anchor */}
        <div ref={bottomRef} className="h-10 w-full" />
      </div>

      {/* Footer */}
      {isFooterVisible ? (
        <LessonViewerFooter
          onPrevious={onPrevious}
          onNext={onNext}
          hasPrevious={hasPrevious}
          hasNext={hasNext}
          onToggleCollapse={onToggleFooter}
        />
      ) : (
        <div
          className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
            isAtBottom
              ? "opacity-100 translate-y-0 shadow-2xl"
              : "opacity-0 translate-y-10 pointer-events-none"
          }`}
        >
          <Button
            className="flex items-center gap-2 rounded-full text-[10px] "
            onClick={onToggleFooter}
          >
            <ChevronUp className="h-4 w-4" />
            {LESSON_VIEWER_LABELS.FOOTER.EXPAND}
          </Button>
        </div>
      )}
    </main>
  )
}
