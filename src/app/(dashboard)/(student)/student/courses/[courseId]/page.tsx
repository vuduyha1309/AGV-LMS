"use client"

import { StudentCourseDetailPage } from "@/app/(dashboard)/components/student-course-detail/StudentCourseDetailPage"
import { useParams } from "next/navigation"

export default function StudentCourseDetailRoute() {
  const params = useParams()
  const courseId = params.courseId as string

  return <StudentCourseDetailPage courseId={courseId} />
}
