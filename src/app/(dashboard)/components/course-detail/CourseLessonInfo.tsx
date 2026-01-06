"use client"

import { Badge } from "@/app/components/ui/badge"
import { LESSON_TYPE_OPTIONS } from "@/lib/constants"
import { formatDuration } from "@/lib/helpers/format-times"
import { Lesson } from "@prisma/client"

interface CourseLessonInfoProps {
  lesson: Lesson | null
  description?: string
}

export function CourseLessonInfo({ lesson, description }: CourseLessonInfoProps) {
  if (!lesson) return null

  const lessonTypeInfo = LESSON_TYPE_OPTIONS[lesson.type]
  const durationDisplay = lesson.duration ? formatDuration(lesson.duration) : ""

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <Badge variant="secondary" className="mb-2 bg-primary/5 text-primary border-primary/10">
            {lessonTypeInfo.label.toUpperCase()} • {durationDisplay}
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900">{lesson.title}</h1>
        </div>
      </div>
      {description && (
        <div className="prose prose-slate max-w-none text-gray-600 mt-4">
          <p className="text-lg leading-relaxed">{description}</p>
        </div>
      )}
    </div>
  )
}
