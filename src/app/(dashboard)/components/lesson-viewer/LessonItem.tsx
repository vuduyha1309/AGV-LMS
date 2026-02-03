"use client"

import { Button } from "@/components/ui/button"
import { LESSON_TYPE_ICONS } from "@/lib/constants"
import { LessonDetail } from "@/lib/types/course.types"
import { Lock } from "lucide-react"
import { memo, useCallback } from "react"

interface LessonItemProps {
  lesson: LessonDetail
  isActive: boolean
  onSelect: (lessonId: string) => void
}

export const LessonItem = memo(function LessonItem({
  lesson,
  isActive,
  onSelect,
}: LessonItemProps) {
  const LessonIcon = LESSON_TYPE_ICONS[lesson.type] || LESSON_TYPE_ICONS.VIDEO
  const isCompleted = lesson.userProgress?.[0]?.isCompleted ?? false
  const isLocked = lesson.isLocked ?? false

  const handleClick = useCallback(() => {
    if (!isLocked) {
      onSelect(lesson.id)
    }
  }, [isLocked, onSelect, lesson.id])

  return (
    <Button
      variant="secondary"
      disabled={isLocked}
      className={`w-full px-6 py-4 flex bg-background items-start gap-4 group transition-all relative h-auto justify-start rounded-none ${
        isLocked
          ? "opacity-50 cursor-not-allowed"
          : isActive
          ? "bg-primary/5 cursor-pointer"
          : "hover:bg-muted/50 cursor-pointer"
      }`}
      onClick={handleClick}
    >
      {/* Active Indicator */}
      {isActive && !isLocked && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />}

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
            isLocked ? "text-muted-foreground" : isActive ? "text-primary" : "text-foreground"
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
})
