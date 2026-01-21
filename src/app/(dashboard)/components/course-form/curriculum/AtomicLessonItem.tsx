"use client"

import { Button } from "@/app/components/ui/button"
import { useAtomicLessonItem } from "@/app/hooks"
import { CURRICULUM_LABELS } from "@/lib/constants"
import { Lesson } from "@prisma/client"
import { ArrowDown, ArrowUp, Clock, Loader2, Pencil, Trash2 } from "lucide-react"

interface AtomicLessonItemProps {
  lesson: Lesson
  moduleId: string
  isFirst?: boolean
  isLast?: boolean
  onEdit?: (lesson: Lesson) => void
}

export function AtomicLessonItem({
  lesson,
  moduleId,
  isFirst = false,
  isLast = false,
  onEdit,
}: AtomicLessonItemProps) {
  const {
    isDeleting,
    isMoving,
    typeConfig,
    TypeIcon,
    handleDelete,
    handleEdit,
    handleMoveUp,
    handleMoveDown,
  } = useAtomicLessonItem({
    lesson,
    moduleId,
    isFirst,
    isLast,
    onEdit,
  })

  const isDisabled = isDeleting || isMoving

  return (
    <div className="group flex items-center gap-2 px-4 py-3 md:px-8 md:py-4 hover:bg-muted/30 transition-colors">
      {/* Move Controls */}
      <div className="flex flex-col gap-0.5 text-muted-foreground/30 group-hover:text-muted-foreground/60 transition-colors">
        <button
          type="button"
          className="hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed p-0.5"
          onClick={handleMoveUp}
          disabled={isFirst || isDisabled}
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className="hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed p-0.5"
          onClick={handleMoveDown}
          disabled={isLast || isDisabled}
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Lesson Icon */}
      <div className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0">
        <TypeIcon className="w-5 h-5" />
      </div>

      {/* Lesson Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm md:text-base truncate">{lesson.title}</h4>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">{typeConfig.label}</span>
          {lesson.duration && (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {lesson.duration} {CURRICULUM_LABELS.DURATION_UNIT}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
        <Button
          variant="ghost"
          size="icon"
          type="button"
          onClick={handleEdit}
          disabled={isDisabled}
          className="h-8 w-8 rounded-lg text-muted-foreground/50 hover:text-primary hover:bg-primary/10"
        >
          <Pencil className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          type="button"
          onClick={handleDelete}
          disabled={isDisabled}
          className="h-8 w-8 rounded-lg text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10"
        >
          {isDeleting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  )
}
