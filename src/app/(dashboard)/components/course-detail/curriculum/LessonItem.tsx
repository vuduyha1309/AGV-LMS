import { LessonDetail } from "@/app/(dashboard)/data/schema"
import { LESSON_TYPE_ICONS, LESSON_TYPE_OPTIONS } from "@/lib/constants"
import { formatDurationText } from "@/lib/helpers/format-times"
import { cn } from "@/lib/utils"
import { Circle } from "lucide-react"

interface LessonItemProps {
  lesson: LessonDetail
  isSelected: boolean
  onClick: (lesson: LessonDetail) => void
}

export function LessonItem({ lesson, isSelected, onClick }: LessonItemProps) {
  const isCompleted = lesson.userProgress?.[0]?.isCompleted ?? false

  const LessonIcon =
    LESSON_TYPE_ICONS[lesson.type as keyof typeof LESSON_TYPE_ICONS] || LESSON_TYPE_ICONS.VIDEO

  const duration = lesson.duration
    ? formatDurationText(lesson.duration)
    : LESSON_TYPE_OPTIONS[lesson.type]?.label

  return (
    <div
      className={cn(
        "flex items-center gap-4 px-5 py-4 cursor-pointer group transition-all relative",
        isSelected ? "bg-primary/5 text-primary" : "hover:bg-ring/5"
      )}
      onClick={() => onClick(lesson)}
    >
      {isSelected && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}

      <div className={cn(isSelected ? "text-primary" : "text-ring group-hover:text-foreground")}>
        <LessonIcon className="h-4 w-4" />
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-xs font-bold truncate",
            isSelected ? "text-primary" : "text-muted-foreground"
          )}
        >
          {lesson.title}
        </p>
        <p className="text-[10px] text-ring mt-1 uppercase font-semibold">{duration}</p>
      </div>

      <div className="flex-shrink-0 text-completed">
        {isCompleted ? (
          <LESSON_TYPE_ICONS.CHECK_COMPLETE className="h-4 w-4 text-chart-1 fill-chart-1/10" />
        ) : (
          <Circle className="h-4 w-4 text-muted-foreground/30" />
        )}
      </div>
    </div>
  )
}
