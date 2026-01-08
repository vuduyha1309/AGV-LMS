"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { LessonDetail } from "@/app/(dashboard)/data/schema"
import { Badge } from "@/app/components/ui/badge"
import { Button } from "@/app/components/ui/button"
import { useLessonComplete } from "@/app/hooks"
import { COURSE_DETAIL_LABELS, LESSON_TYPE_OPTIONS } from "@/lib/constants"
import { formatDuration } from "@/lib/helpers/format-times"

interface CourseLessonInfoProps {
  lesson: LessonDetail | null
  description?: string
}

export function CourseLessonInfo({ lesson, description }: CourseLessonInfoProps) {
  const { refetch } = useCourseDetailContext()

  const { handleComplete, isCompleting } = useLessonComplete({
    lessonId: lesson?.id ?? "",
    onSuccess: refetch,
  })

  if (!lesson) return null

  const lessonTypeInfo = LESSON_TYPE_OPTIONS[lesson.type]
  const durationDisplay = lesson.duration ? formatDuration(lesson.duration) : ""
  const isCompleted = lesson.userProgress?.[0]?.isCompleted ?? false

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <Badge variant="secondary" className="mb-2 bg-primary/5 text-primary border-primary/10">
            {lessonTypeInfo.label.toUpperCase()} • {durationDisplay}
          </Badge>
          <h1 className="text-3xl font-bold text-foreground">{lesson.title}</h1>
        </div>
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
      </div>
      {description && (
        <div className="prose prose-slate max-w-none text-ring mt-4">
          <p className="text-lg leading-relaxed">{description}</p>
        </div>
      )}
    </div>
  )
}
