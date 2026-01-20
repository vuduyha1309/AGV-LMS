"use client"

import { StudentCourseCard } from "@/app/(dashboard)/components/student-course-list/StudentCourseCard"
import { DashboardLoading } from "@/app/components/shared/loading/DashboardLoading"
import { EnrolledCourse } from "@/lib/types/course.types"

interface StudentCourseGridProps {
  isLoading?: boolean
  courses: EnrolledCourse[]
}

export function StudentCourseGrid({ isLoading, courses }: StudentCourseGridProps) {
  if (isLoading) {
    return <DashboardLoading />
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {courses.map((course) => (
        <StudentCourseCard key={course.id} course={course} />
      ))}
    </div>
  )
}
