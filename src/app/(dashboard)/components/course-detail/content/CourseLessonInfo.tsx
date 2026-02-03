"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LESSON_TYPE_OPTIONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { formatDuration } from "@/lib/helpers/format-times"
import { isCompletableLesson } from "@/lib/helpers/lesson-type.helpers"
import { LessonDetail } from "@/lib/types/course.types"
import { SubmissionStatus } from "@prisma/client"
import { PlayCircle } from "lucide-react"

interface CourseLessonInfoProps {
  lesson: LessonDetail | null
  lessonId?: string
  description?: string
  submissionStatus?: SubmissionStatus | null
  assignmentId?: string
  onView?: (
    assignmentId: string,
    submissionStatus: SubmissionStatus | null,
    lessonId?: string
  ) => void
  onNavigation?: () => void
  onStartAssignment?: () => void
  isTeacher?: boolean
}

export function CourseLessonInfo({
  lesson,
  lessonId,
  description,
  submissionStatus,
  assignmentId,
  onNavigation,
  onView,
  onStartAssignment,
  isTeacher = false,
}: CourseLessonInfoProps) {
  if (!lesson) return null

  const lessonTypeInfo = LESSON_TYPE_OPTIONS[lesson.type]
  const durationDisplay = lesson.duration ? formatDuration(lesson.duration) : ""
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

        {canComplete ? (
          <Button variant="default" className="rounded-3xl px-6 font-bold" onClick={onNavigation}>
            <PlayCircle className="h-4 w-4 mr-2" />
            {LESSON_VIEWER_LABELS.ACTIONS.CONTINUE_LEARNING}
          </Button>
        ) : (
          <Button
            variant="default"
            className="rounded-3xl px-6 font-bold"
            onClick={() => {
              if (isTeacher && onStartAssignment) {
                onStartAssignment()
              } else if (assignmentId) {
                const idToPass = lessonId || lesson?.id
                onView?.(assignmentId, submissionStatus ?? null, idToPass)
              }
            }}
          >
            <PlayCircle className="h-4 w-4 mr-2" />
            {isTeacher
              ? LESSON_VIEWER_LABELS.ACTIONS.VIEW_ASSIGNMENT_TEACHER
              : LESSON_VIEWER_LABELS.ACTIONS.START_ASSIGNMENT}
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
