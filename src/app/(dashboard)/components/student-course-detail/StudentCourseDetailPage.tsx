"use client"

import { StudentCourseDetail } from "@/app/(dashboard)/components/student-course-detail/StudentCourseDetail"

interface StudentCourseDetailPageProps {
  courseId: string
}

export function StudentCourseDetailPage({ courseId }: StudentCourseDetailPageProps) {
  return (
    <StudentCourseDetail.Provider courseId={courseId}>
      <StudentCourseDetail.Main>
        <StudentCourseDetail.Header />
        <StudentCourseDetail.Tabs />
      </StudentCourseDetail.Main>
    </StudentCourseDetail.Provider>
  )
}
