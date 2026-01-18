"use client"

import {
  CourseDetailProvider,
  useCourseDetailContext,
} from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { LessonViewerLayout } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerLayout"
import { TEACHER_ROUTES } from "@/lib/constants"
import { CourseDetailData } from "@/lib/types/course.types"
import { Route } from "next"
import { useParams, useRouter } from "next/navigation"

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
  const router = useRouter()
  const { course, isLoading, setSelectedLesson, viewCourseDetail, viewDiscussionOut } =
    useCourseDetailContext()

  const handleNavigateToLesson = (targetLessonId: string) => {
    router.push(TEACHER_ROUTES.LESSONS.VIEW(courseId, targetLessonId) as Route)
  }

  const handleStartAssignment = (assignmentId: string) => {
    router.push(TEACHER_ROUTES.ASSIGNMENT.VIEW(assignmentId) as Route)
  }
  const courseData = {
    ...course,
    enrollment: null,
  } as CourseDetailData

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
    />
  )
}
