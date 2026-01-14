import { LESSON_TYPE_ICONS, LESSON_TYPE_OPTIONS } from "@/lib/constants"
import { formatDurationText } from "@/lib/helpers/format-times"
import { LessonDetail } from "@/lib/types/course.types"
import { cn } from "@/lib/utils"
import { Circle, Lock } from "lucide-react"

interface LessonItemProps {
  lesson: LessonDetail
  isSelected: boolean
  onClick: (lesson: LessonDetail) => void
}

export function LessonItem({ lesson, isSelected, onClick }: LessonItemProps) {
  const isCompleted = lesson.userProgress?.[0]?.isCompleted ?? false
  const isLocked = lesson.isLocked ?? false

  const LessonIcon =
    LESSON_TYPE_ICONS[lesson.type as keyof typeof LESSON_TYPE_ICONS] || LESSON_TYPE_ICONS.VIDEO

  const duration = lesson.duration
    ? formatDurationText(lesson.duration)
    : LESSON_TYPE_OPTIONS[lesson.type]?.label

  const handleClick = () => {
    if (isLocked) return
    onClick(lesson)
  }

  return (
    <div
      className={cn(
        "flex items-center gap-4 px-5 py-4 group transition-all relative",
        isLocked
          ? "opacity-50 cursor-not-allowed"
          : isSelected
          ? "bg-primary/5 text-primary cursor-pointer"
          : "hover:bg-ring/5 cursor-pointer"
      )}
      onClick={handleClick}
    >
      {isSelected && !isLocked && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}

      <div
        className={cn(
          isLocked
            ? "text-muted-foreground/30"
            : isSelected
            ? "text-primary"
            : "text-ring group-hover:text-foreground"
        )}
      >
        {isLocked ? <Lock className="h-4 w-4" /> : <LessonIcon className="h-4 w-4" />}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-xs font-bold truncate",
            isLocked
              ? "text-muted-foreground"
              : isSelected
              ? "text-primary"
              : "text-muted-foreground"
          )}
        >
          {lesson.title}
        </p>
        <p className="text-[10px] text-ring mt-1 uppercase font-semibold">
          {duration}
          {isLocked && " • Khóa"}
        </p>
      </div>

      <div className="flex-shrink-0 text-completed">
        {isLocked ? (
          <Lock className="h-4 w-4 text-muted-foreground/30" />
        ) : isCompleted ? (
          <LESSON_TYPE_ICONS.CHECK_COMPLETE className="h-4 w-4 text-completed" />
        ) : (
          <Circle className="h-4 w-4 text-muted-foreground/30" />
        )}
      </div>
    </div>
  )
}
