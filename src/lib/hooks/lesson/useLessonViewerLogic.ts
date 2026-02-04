import { useLessonViewer } from "@/lib/hooks/lesson/useLessonViewer"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"
import { SubmissionStatus } from "@prisma/client"
import { useCallback, useMemo } from "react"

interface UseLessonViewerLogicProps {
  course: CourseDetailData | null
  lessonId: string
  setSelectedLesson: (lesson: LessonDetail | null) => void
  onNavigateToLesson: (lessonId: string) => void
  onMarkComplete?: (lessonId: string) => void
  onClose: () => void
  onViewDiscussion: () => void
  onStartAssignment?: (
    assignmentId: string,
    submissionStatus: SubmissionStatus | null,
    lessonId?: string
  ) => void
}

export function useLessonViewerLogic({
  course,
  lessonId,
  setSelectedLesson,
  onNavigateToLesson,
  onMarkComplete,
  onClose,
  onViewDiscussion,
  onStartAssignment,
}: UseLessonViewerLogicProps) {
  const viewerLogic = useLessonViewer({
    course,
    lessonId,
    setSelectedLesson,
    onNavigateToLesson,
    onMarkComplete,
  })

  const handleStartAssignment = useCallback(() => {
    if (onStartAssignment && viewerLogic.currentLesson?.assignmentId) {
      const assignmentId = viewerLogic.currentLesson.assignmentId
      const lessonIdParam = viewerLogic.currentLesson.id
      onStartAssignment(assignmentId, null, lessonIdParam)
    }
  }, [onStartAssignment, viewerLogic.currentLesson])

  return useMemo(
    () => ({
      ...viewerLogic,
      course,
      lessonId,
      onClose,
      onViewDiscussion,
      onStartAssignment: handleStartAssignment,
    }),
    [viewerLogic, course, lessonId, onClose, onViewDiscussion, handleStartAssignment]
  )
}
