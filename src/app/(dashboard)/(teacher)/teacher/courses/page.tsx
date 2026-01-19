"use client"

import { CourseTable } from "@/app/(dashboard)/components/course-list/CourseTable"
import { SearchFilterBar } from "@/app/(dashboard)/components/course-list/SearchFilterBar"
import { PageHeader } from "@/app/components/shared/component/PageHeader"
import { useCourses, useTeacherCourseListActions } from "@/app/hooks"
import { COURSE_LIST_HEADERS } from "@/lib/constants/course-list.constants"
import { Plus } from "lucide-react"

export default function TeacherCoursesPage() {
  const { courses, error, search, status, setSearch, setStatus } = useCourses()
  const { handleCreateCourse, handleEditCourse, handleViewCourse } = useTeacherCourseListActions()

  if (error) {
    throw error
  }

  return (
    <div className="space-y-6 px-4 lg:px-6">
      {/* Header */}
      <PageHeader
        title={COURSE_LIST_HEADERS.TITLE}
        description={COURSE_LIST_HEADERS.DESCRIPTION}
        primaryAction={{
          label: COURSE_LIST_HEADERS.CREATE,
          icon: <Plus className="mr-2 h-4 w-4" />,
          onClick: handleCreateCourse,
        }}
      />

      {/* Search & Filter */}
      <SearchFilterBar
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
      />

      {/* Course Table */}
      <CourseTable courses={courses} onEdit={handleEditCourse} onView={handleViewCourse} />
    </div>
  )
}
