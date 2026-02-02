"use client"

import { CourseLessonInfo } from "@/app/(dashboard)/components/course-detail/content/CourseLessonInfo"
import { LessonContentRenderer } from "@/app/(dashboard)/components/course-detail/content/LessonContentRenderer"
import { Card } from "@/components/ui/card"
import { LessonDetail } from "@/lib/types/course.types"
import { SubmissionStatus } from "@prisma/client"

interface CourseContentProps {
  selectedLesson: LessonDetail | null
  description?: string
  assignmentId?: string
  submissionStatus?: SubmissionStatus | null
  lessonId?: string
  onView?: (
    assignmentId: string,
    submissionStatus: SubmissionStatus | null,
    lessonId?: string
  ) => void
  onLessonClick?: () => void
  onStartAssignment?: () => void
  hidePreview?: boolean
  isTeacher?: boolean
}

export function CourseContent({
  selectedLesson,
  description,
  assignmentId,
  submissionStatus,
  lessonId,
  onView,
  onLessonClick,
  onStartAssignment,
  hidePreview = false,
  isTeacher = false,
}: CourseContentProps) {
  const showLessonInfo = selectedLesson?.type

  return (
    <Card className="flex flex-col border shadow-sm bg-transparent gap-6 p-0">
      {!hidePreview && (
        <LessonContentRenderer lesson={selectedLesson} onLessonClick={onLessonClick} />
      )}
      {showLessonInfo && (
        <CourseLessonInfo
          lesson={selectedLesson}
          lessonId={lessonId}
          description={description}
          assignmentId={assignmentId}
          submissionStatus={submissionStatus}
          onView={onView}
          onNavigation={onLessonClick}
          onStartAssignment={onStartAssignment}
          isTeacher={isTeacher}
        />
      )}
    </Card>
  )
}
