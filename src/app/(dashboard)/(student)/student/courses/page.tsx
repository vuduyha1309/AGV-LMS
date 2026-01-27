"use client"

import { CourseList } from "@/app/(dashboard)/components/course-list/CourseList"
import { StudentCourseCard } from "@/app/(dashboard)/components/student-course-list/StudentCourseCard"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { STUDENT_COURSE_FILTER_OPTIONS, STUDENT_COURSES_LABELS } from "@/lib/constants"
import { COURSE_LIST_HEADERS } from "@/lib/constants/course-list.constants"
import { useStudentCourses } from "@/lib/hooks/course"
import { EnrolledCourse } from "@/lib/types/course.types"

export default function StudentCoursesPage() {
  const { courses, isLoading, error, search, status, setSearch, setStatus } = useStudentCourses()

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
        />

        {/* Search & Filter */}
        <CourseList.Toolbar>
          <CourseList.Search placeholder={STUDENT_COURSES_LABELS.SEARCH_PLACEHOLDER} />
          <CourseList.Filter options={STUDENT_COURSE_FILTER_OPTIONS} />
        </CourseList.Toolbar>

        {/* Course Grid */}
        <CourseList.Grid<EnrolledCourse>
          renderItem={(course) => <StudentCourseCard course={course} />}
        />
      </div>
    </CourseList.Provider>
  )
}
