import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { LESSON_TYPE_OPTIONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { LessonDetail } from "@/lib/types/course.types"
import { useMemo } from "react"

interface UseLessonContentProps {
  lesson: LessonDetail
  currentIndex: number
  totalLessons: number
}

export function useLessonContent({ lesson, currentIndex, totalLessons }: UseLessonContentProps) {
  const { course } = useLessonViewerContext()

  const lessonTypeInfo = useMemo(() => LESSON_TYPE_OPTIONS[lesson.type], [lesson.type])

  const durationText = useMemo(
    () =>
      lesson.duration
        ? `${lesson.duration} ${LESSON_VIEWER_LABELS.QUIZ_ASSIGNMENT.MINUTES_SUFFIX}`
        : "",
    [lesson.duration]
  )

  const isStudent = !!course?.enrollment
  const isCompleted = lesson.userProgress?.[0]?.isCompleted ?? false

  const lessonIndexLabel = useMemo(
    () =>
      `${LESSON_VIEWER_LABELS.CONTENT.LESSON_PREFIX} ${currentIndex + 1} ${
        LESSON_VIEWER_LABELS.CONTENT.OF
      } ${totalLessons}`,
    [currentIndex, totalLessons]
  )

  return {
    lessonTypeInfo,
    durationText,
    isStudent,
    isCompleted,
    lessonIndexLabel,
  }
}
