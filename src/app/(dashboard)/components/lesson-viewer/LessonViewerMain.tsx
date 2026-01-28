"use client"

import { LessonContent } from "@/app/(dashboard)/components/lesson-viewer/LessonContent"
import { LessonViewerFooter } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerFooter"
import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { Button } from "@/components/ui/button"
import { LESSON_VIEWER_LABELS } from "@/lib/constants"
import { ChevronUp } from "lucide-react"

export function LessonViewerMain() {
  const { isFooterVisible, toggleFooter, isAtBottom, bottomRef } = useLessonViewerContext()

  return (
    <main className="flex-1 flex flex-col bg-muted/30 relative overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <LessonContent />
        {/* Scroll bottom anchor */}
        <div ref={bottomRef} className="h-10 w-full" />
      </div>

      {/* Footer */}
      {isFooterVisible ? (
        <LessonViewerFooter />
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
            onClick={toggleFooter}
          >
            <ChevronUp className="h-4 w-4" />
            {LESSON_VIEWER_LABELS.FOOTER.EXPAND}
          </Button>
        </div>
      )}
    </main>
  )
}
