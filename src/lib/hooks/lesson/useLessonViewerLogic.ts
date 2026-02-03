import { useLessonViewer } from "@/lib/hooks/lesson/useLessonViewer"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"
import { SubmissionStatus } from "@prisma/client"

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

  const handleStartAssignment = () => {
    if (onStartAssignment && viewerLogic.currentLesson?.assignmentId) {
      const assignmentId = viewerLogic.currentLesson.assignmentId
      const lessonIdParam = viewerLogic.currentLesson.id
      // Note: submissionStatus will be fetched/determined by the assignment viewer page
      onStartAssignment(assignmentId, null, lessonIdParam)
    }
  }

  return {
    ...viewerLogic,
    course,
    lessonId,
    onClose,
    onViewDiscussion,
    onStartAssignment: handleStartAssignment,
  }
}
