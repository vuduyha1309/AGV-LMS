"use client"

import { TeacherCourseDetail } from "@/app/(dashboard)/components/course-detail/TeacherCourseDetail"
import { useParams } from "next/navigation"

export default function CourseDetailPage() {
  const params = useParams()
  const courseId = params.courseId as string

  return (
    <TeacherCourseDetail.Provider courseId={courseId}>
      <TeacherCourseDetail.Main>
        <TeacherCourseDetail.Header />
        <TeacherCourseDetail.Tabs />
      </TeacherCourseDetail.Main>
    </TeacherCourseDetail.Provider>
  )
}
