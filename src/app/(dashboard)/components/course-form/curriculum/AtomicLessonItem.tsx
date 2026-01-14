"use client"

import { Button } from "@/app/components/ui/button"
import { useAtomicLessonItem } from "@/app/hooks"
import { CURRICULUM_LABELS } from "@/lib/constants"
import { Lesson } from "@prisma/client"
import { Clock, Loader2, Trash2 } from "lucide-react"

interface AtomicLessonItemProps {
  lesson: Lesson
  moduleId: string
}

/**
 * Lesson item using atomic operations.
 * All changes are persisted immediately to DB.
 */
export function AtomicLessonItem({ lesson, moduleId }: AtomicLessonItemProps) {
  const { isDeleting, typeConfig, TypeIcon, handleDelete } = useAtomicLessonItem({
    lesson,
    moduleId,
  })

  return (
    <div className="group flex items-center gap-4 px-4 py-3 md:px-8 md:py-4 hover:bg-muted/30 transition-colors">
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
      <Button
        variant="ghost"
        size="icon"
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="h-8 w-8 rounded-lg text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
      >
        {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
      </Button>
    </div>
  )
}
