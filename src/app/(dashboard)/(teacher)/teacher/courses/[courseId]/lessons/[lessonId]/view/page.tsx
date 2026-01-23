"use client"

import {
  CourseDetailProvider,
  useCourseDetailContext,
} from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { LessonViewerLayout } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerLayout"
import { useTeacherLessonViewActions } from "@/lib/hooks/lesson"
import { useParams } from "next/navigation"

export default function LessonViewPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const lessonId = params.lessonId as string

  return (
    <CourseDetailProvider courseId={courseId}>
      <LessonViewPageContent courseId={courseId} lessonId={lessonId} />
    </CourseDetailProvider>
  )
}

function LessonViewPageContent({ courseId, lessonId }: { courseId: string; lessonId: string }) {
  const {
    course,
    isLoading,
    setSelectedLesson,
    viewCourseDetail,
    viewDiscussionOut,
    markLessonAsCompleted,
  } = useCourseDetailContext()

  const { handleNavigateToLesson, handleStartAssignment, courseData } = useTeacherLessonViewActions(
    {
      courseId,
      course,
    }
  )

  return (
    <LessonViewerLayout
      lessonId={lessonId}
      course={courseData}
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
