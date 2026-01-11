"use client"

import { StudentCourseCard } from "@/app/(dashboard)/components/student-course-list/StudentCourseCard"
import { EnrolledCourse } from "@/lib/types/course"

interface StudentCourseGridProps {
  courses: EnrolledCourse[]
  onCourseClick?: (courseId: string) => void
}

export function StudentCourseGrid({ courses, onCourseClick }: StudentCourseGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {courses.map((course) => (
        <StudentCourseCard key={course.id} course={course} onClick={onCourseClick} />
      ))}
    </div>
  )
}
