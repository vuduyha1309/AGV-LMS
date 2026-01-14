"use client"

import { Badge } from "@/app/components/ui/badge"
import { Button } from "@/app/components/ui/button"
import { useLessonComplete } from "@/app/hooks"
import { COURSE_DETAIL_LABELS, LESSON_TYPE_OPTIONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { formatDuration } from "@/lib/helpers/format-times"
import { isCompletableLesson } from "@/lib/helpers/lesson-type.helpers"
import { LessonDetail } from "@/lib/types/course.types"
import { PlayCircle } from "lucide-react"

interface CourseLessonInfoProps {
  lesson: LessonDetail | null
  description?: string
  onRefetch?: () => void
  onStartAssignment?: () => void
}

export function CourseLessonInfo({
  lesson,
  description,
  onRefetch,
  onStartAssignment,
}: CourseLessonInfoProps) {
  const { handleComplete, isCompleting } = useLessonComplete({
    lessonId: lesson?.id ?? "",
    onSuccess: onRefetch,
  })

  if (!lesson) return null

  const lessonTypeInfo = LESSON_TYPE_OPTIONS[lesson.type]
  const durationDisplay = lesson.duration ? formatDuration(lesson.duration) : ""
  const isCompleted = lesson.userProgress?.[0]?.isCompleted ?? false
  const canComplete = isCompletableLesson(lesson.type)

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <Badge variant="secondary" className="mb-2 bg-primary/5 text-primary border-primary/10">
            {lessonTypeInfo.label.toUpperCase()} • {durationDisplay}
          </Badge>
          <h1 className="text-3xl font-bold text-foreground">{lesson.title}</h1>
        </div>

        {/* VIDEO and TEXT lessons */}
        {canComplete ? (
          <Button
            variant={isCompleted ? "outline" : "default"}
            className="rounded-3xl px-6 font-bold"
            onClick={handleComplete}
            disabled={isCompleting || isCompleted}
          >
            {isCompleted
              ? COURSE_DETAIL_LABELS.ALREADY_COMPLETED
              : COURSE_DETAIL_LABELS.MARK_COMPLETE}
          </Button>
        ) : (
          /* Quiz/Assignment lessons */
          <Button
            variant="default"
            className="rounded-3xl px-6 font-bold"
            onClick={onStartAssignment}
          >
            <PlayCircle className="h-4 w-4 mr-2" />
            {LESSON_VIEWER_LABELS.ACTIONS.START_ASSIGNMENT}
          </Button>
        )}
      </div>
      {description && (
        <div className="prose prose-slate max-w-none text-ring mt-4">
          <p className="text-lg leading-relaxed">{description}</p>
        </div>
      )}
    </div>
  )
}
