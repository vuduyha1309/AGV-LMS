"use client"
import { CourseTableRow } from "@/app/(dashboard)/components/course-list/CourseTableRow"
import { CourseWithCounts } from "@/app/(dashboard)/data/schema"
import { DashboardCard } from "@/app/components/shared/component/DashboardCard"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/app/components/ui/table"
import { ARRAY_LENGTH } from "@/lib/constants"
import { COURSE_LIST_LABELS } from "@/lib/constants/course-list.constants"

interface CourseTableProps {
  courses: CourseWithCounts[]
  onEdit?: (id: string) => void
  onView?: (id: string) => void
}

export function CourseTable({ courses, onEdit, onView }: CourseTableProps) {
  return (
    <DashboardCard className="w-full !overflow-x-auto">
      <Table className="w-full caption-bottom text-sm">
        <TableHeader>
          <TableRow>
            <TableHead className="text-foreground whitespace-nowrap w-full">
              {COURSE_LIST_LABELS.TABLE_HEAD_COURSE}
            </TableHead>
            <TableHead className="text-foreground  whitespace-nowrap">
              {COURSE_LIST_LABELS.TABLE_HEAD_STATUS}
            </TableHead>
            <TableHead className="text-foreground  whitespace-nowrap">
              {COURSE_LIST_LABELS.TABLE_HEAD_ENROLLED}
            </TableHead>
            <TableHead className="text-foreground  whitespace-nowrap">
              {COURSE_LIST_LABELS.TABLE_HEAD_LESSONS}
            </TableHead>
            <TableHead className="text-foreground  whitespace-nowrap text-right">
              {COURSE_LIST_LABELS.TABLE_HEAD_ACTIONS}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.length === ARRAY_LENGTH.EMPTY ? (
            <TableRow>
              <td colSpan={5} className="p-8 text-center text-muted-foreground">
                {COURSE_LIST_LABELS.NO_COURSES_MESSAGE}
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
