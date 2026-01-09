"use client"

import { CourseDetailProvider } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { LessonViewerLayout } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerLayout"
import { useParams } from "next/navigation"

export default function LessonViewPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const lessonId = params.lessonId as string

  return (
    <CourseDetailProvider courseId={courseId}>
      <LessonViewerLayout lessonId={lessonId} />
    </CourseDetailProvider>
  )
}
