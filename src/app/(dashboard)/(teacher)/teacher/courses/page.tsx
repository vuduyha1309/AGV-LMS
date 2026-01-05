import { CourseTable } from "@/app/(dashboard)/components/course-list/CourseTable"
import { SearchFilterBar } from "@/app/(dashboard)/components/course-list/SearchFilterBar"
import { PageHeader, Plus } from "@/app/components/shared/component/PageHeader"
import { mockCourses } from "@/lib/data/mockCourses"

export default function TeacherCoursesPage() {
  return (
    <div className="space-y-6 px-4 lg:px-6">
      {/* Header */}
      <PageHeader
        title="Quản lý khóa học"
        description="Tạo, quản lý và xuất bản nội dung giáo dục"
        primaryAction={{
          label: "Tạo khóa học mới",
          icon: <Plus className="mr-2 h-4 w-4" />,
        }}
      />

      {/* Search & Filter */}
      <SearchFilterBar />

      {/* Course Table */}
      <CourseTable courses={mockCourses} />
    </div>
  )
}
