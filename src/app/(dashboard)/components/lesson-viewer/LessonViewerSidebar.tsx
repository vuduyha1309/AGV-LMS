"use client"

import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { LessonItem } from "@/app/(dashboard)/components/lesson-viewer/LessonItem"
import { LESSON_VIEWER_LABELS } from "@/lib/constants"
import { useCallback } from "react"

export function LessonViewerSidebar() {
  const { course, lessonId: currentLessonId, handleSelectLesson } = useLessonViewerContext()

  const modules = course?.modules ?? []

  const handleLessonSelect = useCallback(
    (lessonId: string) => {
      handleSelectLesson(lessonId)
    },
    [handleSelectLesson]
  )

  return (
    <aside className="w-80 border-l border-border bg-card flex flex-col overflow-hidden animate-in slide-in-from-right duration-500 shadow-2xl">
      {/* Header */}
      <div className="p-6 border-b border-border flex flex-col gap-1 bg-muted/50">
        <h3 className="font-black text-xs uppercase tracking-widest text-muted-foreground">
          {LESSON_VIEWER_LABELS.SIDEBAR.TITLE}
        </h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-sm font-bold text-foreground">
            {LESSON_VIEWER_LABELS.SIDEBAR.SUBTITLE}
          </span>
          <span className="h-5 gap-1 rounded-4xl border border-transparent px-2 py-0.5 text-[10px] font-black inline-flex items-center justify-center bg-secondary text-secondary-foreground">
            {modules.length} {LESSON_VIEWER_LABELS.SIDEBAR.MODULES_SUFFIX}
          </span>
        </div>
      </div>

      {/* Module List */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {modules.map((module, moduleIndex) => (
          <div key={module.id} className="border-b border-border last:border-0">
            {/* Module Header */}
            <div className="px-6 py-4 bg-muted/50 flex items-center gap-3">
              <span className="text-[10px] font-black text-muted-foreground/50">
                {String(moduleIndex + 1).padStart(2, "0")}
              </span>
              <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest truncate">
                {module.title}
              </h4>
            </div>

            {/* Lessons */}
            <div className="py-2">
              {module.lessons.map((lesson) => (
                <LessonItem
                  key={lesson.id}
                  lesson={lesson}
                  isActive={lesson.id === currentLessonId}
                  onSelect={handleLessonSelect}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}
