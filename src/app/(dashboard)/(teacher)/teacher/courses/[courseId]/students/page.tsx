"use client"

import { CourseStudents } from "@/app/(dashboard)/components/course-students/CourseStudents"
import { useParams } from "next/navigation"

export default function CourseStudentsPage() {
  const params = useParams()
  const courseId = params.courseId as string

  return (
    <CourseStudents.Root courseId={courseId}>
      <div className="space-y-6 px-4 lg:px-6">
        <CourseStudents.Header />
        <CourseStudents.Stats />
        <CourseStudents.List toolbar={<CourseStudents.Toolbar />} />
        <CourseStudents.Modal />
      </div>
    </CourseStudents.Root>
  )
}
