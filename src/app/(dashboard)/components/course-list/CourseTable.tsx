"use client"
import { CourseTableRow } from "@/app/(dashboard)/components/course-list/CourseTableRow"
import { DashboardCard } from "@/app/components/shared/component/DashboardCard"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/app/components/ui/table"
import { MockCourse } from "@/lib/data/mockCourses"

interface CourseTableProps {
  courses: MockCourse[]
  onEdit?: (id: string) => void
  onView?: (id: string) => void
}

export function CourseTable({ courses, onEdit, onView }: CourseTableProps) {
  return (
    <DashboardCard className="w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[40%]">Nội dung khóa học</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Số người đăng ký</TableHead>
            <TableHead>Bài học</TableHead>
            <TableHead className="text-right">Thao tác</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.map((course) => (
            <CourseTableRow key={course.id} course={course} onEdit={onEdit} onView={onView} />
          ))}
        </TableBody>
      </Table>
    </DashboardCard>
  )
}
