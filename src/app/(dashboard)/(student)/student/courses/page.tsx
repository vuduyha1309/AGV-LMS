"use client"

import { StudentCourseGrid } from "@/app/(dashboard)/components/student-course-list/StudentCourseGrid"
import { StudentSearchFilterBar } from "@/app/(dashboard)/components/student-course-list/StudentSearchFilterBar"
import { useStudentCourses } from "@/app/hooks/course"
import { ARRAY_LENGTH, STUDENT_COURSES_LABELS } from "@/lib/constants"

export default function StudentCoursesPage() {
  const { courses, isLoading, error, search, status, setSearch, setStatus } = useStudentCourses()

  if (error) {
    throw error
  }

  return (
    <div className="space-y-6 px-4 lg:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{STUDENT_COURSES_LABELS.PAGE_TITLE}</h2>
          <p className="text-muted-foreground mt-1">{STUDENT_COURSES_LABELS.PAGE_DESCRIPTION}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <StudentSearchFilterBar
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
      />

      {/* Course Grid */}
      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">
          {STUDENT_COURSES_LABELS.LOADING_MESSAGE}
        </div>
      ) : courses.length === ARRAY_LENGTH.EMPTY ? (
        <div className="text-center py-12 text-muted-foreground">
          {STUDENT_COURSES_LABELS.EMPTY_MESSAGE}
        </div>
      ) : (
        <StudentCourseGrid courses={courses} />
      )}
    </div>
  )
}
