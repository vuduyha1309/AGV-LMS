"use client"

import { LessonViewerLayout } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerLayout"
import {
  StudentCourseDetailProvider,
  useStudentCourseDetailContext,
} from "@/app/(dashboard)/components/student-course-detail/context/student-course-detail.context"
import { STUDENT_ROUTES } from "@/lib/constants"
import { useStudentAssignmentActions } from "@/lib/hooks/assignment/useStudentAssignmentActions"
import { SubmissionStatus } from "@prisma/client"
import { useParams } from "next/navigation"
import { useCallback, useState } from "react"

export default function StudentLessonViewPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const lessonId = params.lessonId as string

  return (
    <StudentCourseDetailProvider courseId={courseId}>
      <StudentLessonViewPageContent courseId={courseId} initialLessonId={lessonId} />
    </StudentCourseDetailProvider>
  )
}

function StudentLessonViewPageContent({
  courseId,
  initialLessonId,
}: {
  courseId: string
  initialLessonId: string
}) {
  // Local state for current lesson - allows smooth navigation without page re-render
  const [currentLessonId, setCurrentLessonId] = useState(initialLessonId)

  const { handleViewAssignment } = useStudentAssignmentActions()
  const {
    course,
    isLoading,
    setSelectedLesson,
    viewCourseDetail,
    viewDiscussionOut,
    markLessonAsCompleted,
  } = useStudentCourseDetailContext()

  const handleNavigateToLesson = useCallback(
    (targetLessonId: string) => {
      // Update local state (triggers sidebar re-render only)
      setCurrentLessonId(targetLessonId)
      // Update URL without triggering Next.js navigation
      const url = STUDENT_ROUTES.LESSONS.VIEW(courseId, targetLessonId)
      window.history.replaceState({ ...window.history.state, as: url, url }, "", url)
    },
    [courseId]
  )

  const handleStartAssignment = useCallback(
    (assignmentId: string, submissionStatus: SubmissionStatus | null, lessonIdParam?: string) => {
      const finalLessonId = lessonIdParam || currentLessonId
      handleViewAssignment(assignmentId, submissionStatus, finalLessonId)
    },
    [currentLessonId, handleViewAssignment]
  )

  return (
    <LessonViewerLayout
      lessonId={currentLessonId}
      course={course}
      isLoading={isLoading}
      setSelectedLesson={setSelectedLesson}
      onClose={viewCourseDetail}
      onViewDiscussion={viewDiscussionOut}
      onNavigateToLesson={handleNavigateToLesson}
      onStartAssignment={handleStartAssignment}
      onMarkComplete={markLessonAsCompleted}
    />
  )
}
