"use client"

import { CourseTable } from "@/app/(dashboard)/components/course-list/CourseTable"
import { SearchFilterBar } from "@/app/(dashboard)/components/course-list/SearchFilterBar"
import { PageHeader } from "@/app/components/shared/component/PageHeader"
import { useCourses } from "@/app/hooks"
import { TEACHER_ROUTES } from "@/lib/constants"
import { Plus } from "lucide-react"
import { Route } from "next"
import { useRouter } from "next/navigation"

export default function TeacherCoursesPage() {
  const router = useRouter()
  const { courses, isLoading, search, status, setSearch, setStatus } = useCourses()

  const handleCreateCourse = () => {
    router.push(TEACHER_ROUTES.COURSES.CREATE)
  }

  const handleEditCourse = (id: string) => {
    router.push(TEACHER_ROUTES.COURSES.EDIT(id) as Route)
  }

  const handleViewCourse = (id: string) => {
    router.push(TEACHER_ROUTES.COURSES.VIEW(id) as Route)
  }

  return (
    <div className="space-y-6 px-4 lg:px-6">
      {/* Header */}
      <PageHeader
        title="Quản lý khóa học"
        description="Tạo, quản lý và xuất bản nội dung giáo dục"
        primaryAction={{
          label: "Tạo khóa học mới",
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
      <CourseTable
        courses={courses}
        isLoading={isLoading}
        onEdit={handleEditCourse}
        onView={handleViewCourse}
      />
    </div>
  )
}
