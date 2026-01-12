"use client"

import { LessonInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { Button } from "@/app/components/ui/button"
import { useLessonItem } from "@/app/hooks"
import { cn } from "@/lib/utils"
import { Clock, Pencil, Trash2 } from "lucide-react"

interface LessonItemProps {
  lesson: LessonInput
  onDelete: () => void
  onUpdate: (updates: Partial<LessonInput>) => void
}

export function LessonItem({ lesson, onDelete, onUpdate }: LessonItemProps) {
  const { isEditing, TypeIcon, typeLabel, enableEditing, handleTitleChange, handleKeyDown } =
    useLessonItem({ lesson, onUpdate })

  return (
    <div className="group flex items-center gap-3 px-4 py-3 md:px-8 md:py-4 hover:bg-muted/30 transition-colors">
      {/* Type Icon */}
      <div
        className={cn(
          "flex items-center justify-center w-8 h-8 rounded-lg",
          "bg-primary/10 text-primary"
        )}
      >
        {TypeIcon && <TypeIcon className="w-4 h-4" />}
      </div>

      {/* Lesson Info */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            type="text"
            defaultValue={lesson.title}
            onBlur={handleTitleChange}
            onKeyDown={handleKeyDown}
            autoFocus
            className="w-full bg-transparent border-b border-primary outline-none text-sm font-medium"
          />
        ) : (
          <p className="text-sm font-medium truncate">{lesson.title}</p>
        )}
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-muted-foreground">{typeLabel}</span>{" "}
          {lesson.duration && (
            <>
              <span className="text-muted-foreground/30">•</span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {lesson.duration} m
              </span>
            </>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button type="button" variant="secondary" size="icon" onClick={enableEditing}>
          <Pencil className="w-3.5 h-3.5" />
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="icon"
          onClick={onDelete}
          className="text-destructive/50 hover:text-destructive"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  )
}
