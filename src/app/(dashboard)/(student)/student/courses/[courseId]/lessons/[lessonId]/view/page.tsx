"use client"

import { LessonViewerLayout } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerLayout"
import {
  StudentCourseDetailProvider,
  useStudentCourseDetailContext,
} from "@/app/(dashboard)/components/student-course-detail/context/student-course-detail.context"
import { STUDENT_ROUTES } from "@/lib/constants"
import { useStudentAssignmentActions } from "@/lib/hooks/assignment/useStudentAssignmentActions"
import { SubmissionStatus } from "@prisma/client"
import { Route } from "next"
import { useParams, useRouter } from "next/navigation"

export default function StudentLessonViewPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const lessonId = params.lessonId as string

  return (
    <StudentCourseDetailProvider courseId={courseId}>
      <StudentLessonViewPageContent courseId={courseId} lessonId={lessonId} />
    </StudentCourseDetailProvider>
  )
}

function StudentLessonViewPageContent({
  courseId,
  lessonId,
}: {
  courseId: string
  lessonId: string
}) {
  const router = useRouter()
  const { handleViewAssignment } = useStudentAssignmentActions()
  const {
    course,
    isLoading,
    setSelectedLesson,
    viewCourseDetail,
    viewDiscussionOut,
    markLessonAsCompleted,
  } = useStudentCourseDetailContext()

  const handleNavigateToLesson = (targetLessonId: string) => {
    router.push(STUDENT_ROUTES.LESSONS.VIEW(courseId, targetLessonId) as Route)
  }

  const handleStartAssignment = (
    assignmentId: string,
    submissionStatus: SubmissionStatus | null,
    lessonIdParam?: string
  ) => {
    const finalLessonId = lessonIdParam || lessonId
    handleViewAssignment(assignmentId, submissionStatus, finalLessonId)
  }

  return (
    <LessonViewerLayout
      lessonId={lessonId}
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
