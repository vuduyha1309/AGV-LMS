"use client"

import { Badge } from "@/app/components/ui/badge"
import { Card } from "@/app/components/ui/card"
import { PreviewLesson } from "@/app/hooks/lesson/useLessonForm"
import {
  CURRICULUM_LABELS,
  LESSON_TYPE_CONTENT_LABELS,
  LESSON_TYPE_ICONS,
  LESSON_TYPE_OPTIONS,
} from "@/lib/constants"

interface LessonPreviewProps {
  lesson: PreviewLesson
}

export function LessonPreview({ lesson }: LessonPreviewProps) {
  const Icon =
    LESSON_TYPE_ICONS[lesson.type as keyof typeof LESSON_TYPE_ICONS] || LESSON_TYPE_ICONS.VIDEO
  const label =
    LESSON_TYPE_CONTENT_LABELS[lesson.type as keyof typeof LESSON_TYPE_CONTENT_LABELS] ||
    LESSON_TYPE_CONTENT_LABELS.VIDEO
  const lessonTypeInfo = LESSON_TYPE_OPTIONS[lesson.type]

  return (
    <Card className="overflow-hidden rounded-2xl border shadow-sm">
      {/* Lesson type banner */}
      <div className="aspect-video w-full bg-foreground flex items-center justify-center">
        <div className="text-center">
          <Icon className="h-16 w-16 mx-auto mb-3 text-primary animate-pulse" />
          <p className="font-bold text-lg text-background">{label}</p>
        </div>
      </div>

      {/* Lesson info */}
      <div className="p-6 space-y-3">
        <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10">
          {lessonTypeInfo.label.toUpperCase()} • {lesson.duration} {CURRICULUM_LABELS.DURATION_UNIT}
        </Badge>
        <h3 className="text-2xl font-bold text-foreground">{lesson.title}</h3>
        {lesson.content && <p className="text-muted-foreground line-clamp-3">{lesson.content}</p>}
      </div>
    </Card>
  )
}
