"use client"

import { CourseList } from "@/app/(dashboard)/components/course-list/CourseList"
import { CourseTable } from "@/app/(dashboard)/components/course-list/CourseTable"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { COURSE_FILTER_OPTIONS } from "@/lib/constants"
import { COURSE_LIST_HEADERS } from "@/lib/constants/course-list.constants"
import { useCourses, useTeacherCourseListActions } from "@/lib/hooks"
import { Plus } from "lucide-react"

export default function TeacherCoursesPage() {
  const { courses, isLoading, error, search, status, setSearch, setStatus } = useCourses()
  const { handleCreateCourse, handleEditCourse, handleViewCourse } = useTeacherCourseListActions()

  if (error) {
    throw error
  }

  return (
    <CourseList.Provider
      state={{ courses, isLoading, search, status }}
      actions={{ setSearch, setStatus }}
    >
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
        <CourseList.Toolbar>
          <CourseList.Search placeholder="Tìm kiếm theo tiêu đề..." />
          <CourseList.Filter options={COURSE_FILTER_OPTIONS} />
        </CourseList.Toolbar>

        {/* Course Grid */}
        <CourseTable onEdit={handleEditCourse} onView={handleViewCourse} />
      </div>
    </CourseList.Provider>
  )
}
