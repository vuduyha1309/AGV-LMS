"use client"
import { CourseTableRow } from "@/app/(dashboard)/components/course-list/CourseTableRow"
import { CourseWithCounts } from "@/app/(dashboard)/data/schema"
import { DashboardCard } from "@/app/components/shared/component/DashboardCard"
import { Skeleton } from "@/app/components/ui/skeleton"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/app/components/ui/table"

interface CourseTableProps {
  courses: CourseWithCounts[]
  isLoading?: boolean
  onEdit?: (id: string) => void
  onView?: (id: string) => void
}

export function CourseTable({ courses, isLoading, onEdit, onView }: CourseTableProps) {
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
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <TableRow key={i}>
                <td colSpan={5} className="p-4">
                  <Skeleton className="h-12 w-full" />
                </td>
              </TableRow>
            ))
          ) : courses.length === 0 ? (
            <TableRow>
              <td colSpan={5} className="p-8 text-center text-muted-foreground">
                Chưa có khóa học nào. Hãy tạo khóa học đầu tiên!
              </td>
            </TableRow>
          ) : (
            courses.map((course) => (
              <CourseTableRow key={course.id} course={course} onEdit={onEdit} onView={onView} />
            ))
          )}
        </TableBody>
      </Table>
    </DashboardCard>
  )
}
