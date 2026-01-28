"use client"

import { useLessonViewer } from "@/lib/hooks/lesson/useLessonViewer"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"

interface UseLessonViewerLogicProps {
  course: CourseDetailData | null
  lessonId: string
  setSelectedLesson: (lesson: LessonDetail | null) => void
  onNavigateToLesson: (lessonId: string) => void
  onMarkComplete?: (lessonId: string) => void
  onClose: () => void
  onViewDiscussion: () => void
  onStartAssignment?: (assignmentId: string) => void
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
      onStartAssignment(viewerLogic.currentLesson.assignmentId)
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
