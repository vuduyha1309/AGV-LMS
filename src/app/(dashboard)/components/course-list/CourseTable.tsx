"use client"
import { CourseTableRow } from "@/app/(dashboard)/components/course-list/CourseTableRow"
import { CourseWithCounts } from "@/app/(dashboard)/data/schema"
import { DashboardCard } from "@/components/shared/component/DashboardCard"
import { EmptyState } from "@/components/shared/empty-state"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ARRAY_LENGTH } from "@/lib/constants"
import { COURSE_LIST_LABELS } from "@/lib/constants/course-list.constants"

import { useCourseListContext } from "@/app/(dashboard)/components/course-list/CourseList"

interface CourseTableProps {
  onEdit?: (id: string) => void
  onView?: (id: string) => void
}

export function CourseTable({ onEdit, onView }: CourseTableProps) {
  const {
    state: { courses },
  } = useCourseListContext<unknown, CourseWithCounts>()

  if (courses.length === ARRAY_LENGTH.EMPTY) {
    return <EmptyState variant="course" title={COURSE_LIST_LABELS.NO_COURSES_MESSAGE} />
  }

  return (
    <DashboardCard className="w-full p-0">
      <div className="overflow-x-auto w-full">
        <Table className="w-full min-w-[800px] table-fixed caption-bottom text-sm">
          <TableHeader>
            <TableRow>
              <TableHead className="text-foreground w-[40%]">
                {COURSE_LIST_LABELS.TABLE_HEAD_COURSE}
              </TableHead>
              <TableHead className="text-foreground whitespace-nowrap w-[15%]">
                {COURSE_LIST_LABELS.TABLE_HEAD_STATUS}
              </TableHead>
              <TableHead className="text-foreground whitespace-nowrap w-[15%]">
                {COURSE_LIST_LABELS.TABLE_HEAD_ENROLLED}
              </TableHead>
              <TableHead className="text-foreground whitespace-nowrap w-[15%]">
                {COURSE_LIST_LABELS.TABLE_HEAD_LESSONS}
              </TableHead>
              <TableHead className="text-foreground whitespace-nowrap text-right w-[15%]">
                {COURSE_LIST_LABELS.TABLE_HEAD_ACTIONS}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courses.map((course) => (
              <CourseTableRow key={course.id} course={course} onEdit={onEdit} onView={onView} />
            ))}
          </TableBody>
        </Table>
      </div>
    </DashboardCard>
  )
}
