"use client"

import { Button } from "@/app/components/ui/button"
import { LESSON_TYPE_ICONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { ModuleDetail } from "@/lib/types/course.types"
import { Lock } from "lucide-react"

interface LessonViewerSidebarProps {
  modules: ModuleDetail[]
  currentLessonId: string
  onSelectLesson: (lessonId: string) => void
}

// eslint-disable-next-line max-lines-per-function
export function LessonViewerSidebar({
  modules,
  currentLessonId,
  onSelectLesson,
}: LessonViewerSidebarProps) {
  const handleLessonClick = (lessonId: string, isLocked?: boolean) => {
    if (isLocked) return
    onSelectLesson(lessonId)
  }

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
              {module.lessons.map((lesson) => {
                const isActive = lesson.id === currentLessonId
                const LessonIcon = LESSON_TYPE_ICONS[lesson.type] || LESSON_TYPE_ICONS.VIDEO
                const isCompleted = lesson.userProgress?.[0]?.isCompleted ?? false
                const isLocked = lesson.isLocked ?? false

                return (
                  <Button
                    key={lesson.id}
                    variant="secondary"
                    disabled={isLocked}
                    className={`w-full px-6 py-4 flex bg-background items-start gap-4 group transition-all relative h-auto justify-start rounded-none ${
                      isLocked
                        ? "opacity-50 cursor-not-allowed"
                        : isActive
                        ? "bg-primary/5 cursor-pointer"
                        : "hover:bg-muted/50 cursor-pointer"
                    }`}
                    onClick={() => handleLessonClick(lesson.id, isLocked)}
                  >
                    {/* Active Indicator */}
                    {isActive && !isLocked && (
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />
                    )}

                    {/* Icon */}
                    <div
                      className={`mt-0.5 shrink-0 ${
                        isLocked
                          ? "text-muted-foreground/30"
                          : isCompleted
                          ? "text-completed"
                          : isActive
                          ? "text-primary"
                          : "text-muted-foreground/30 group-hover:text-foreground"
                      }`}
                    >
                      {isLocked ? (
                        <Lock className="h-4 w-4" />
                      ) : isCompleted ? (
                        <LESSON_TYPE_ICONS.CHECK_COMPLETE className="h-4 w-4" />
                      ) : (
                        <LessonIcon className="h-4 w-4" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 text-left">
                      <p
                        className={`text-xs font-bold leading-snug ${
                          isLocked
                            ? "text-muted-foreground"
                            : isActive
                            ? "text-primary"
                            : "text-foreground"
                        }`}
                      >
                        {lesson.title}
                      </p>
                      <p className="text-[9px] text-muted-foreground mt-1.5 font-black uppercase tracking-widest">
                        {lesson.duration ? `${lesson.duration} min` : ""} • {lesson.type}
                        {isLocked && " • Khóa"}
                      </p>
                    </div>
                  </Button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}
