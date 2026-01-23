"use client"

import { CourseStudentRow } from "@/app/(dashboard)/components/course-students/CourseStudentRow"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { COURSE_STUDENTS_LABELS, COURSE_STUDENTS_TABLE_HEADERS } from "@/lib/constants"
import { CourseStudentResult } from "@/lib/types/course.types"

interface CourseStudentsTableProps {
  students: CourseStudentResult[]
  isEmpty: boolean
  isNotFound: boolean
  toolbar?: React.ReactNode
}

export function CourseStudentsTable({
  students,
  isEmpty,
  isNotFound,
  toolbar,
}: CourseStudentsTableProps) {
  return (
    <Card className="flex flex-col ring-foreground/10 bg-card text-card-foreground gap-6 overflow-hidden rounded-2xl py-6 text-sm">
      {toolbar && (
        <CardHeader className="gap-2 rounded-t-xl px-6 pb-6 border-b">{toolbar}</CardHeader>
      )}
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-4/12">{COURSE_STUDENTS_TABLE_HEADERS.STUDENT}</TableHead>
              <TableHead className="w-2/12">{COURSE_STUDENTS_TABLE_HEADERS.JOIN_DATE}</TableHead>
              <TableHead className="w-4/12">{COURSE_STUDENTS_TABLE_HEADERS.PROGRESS}</TableHead>
              <TableHead className="w-2/12"> {COURSE_STUDENTS_TABLE_HEADERS.STATUS}</TableHead>
              {/* <TableHead className="text-right">{COURSE_STUDENTS_TABLE_HEADERS.ACTIONS}</TableHead> */}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isEmpty && (
              <tr>
                <td colSpan={5} className="p-10 text-center text-muted-foreground">
                  {COURSE_STUDENTS_LABELS.EMPTY_MESSAGE}
                </td>
              </tr>
            )}

            {!isEmpty && isNotFound && (
              <tr>
                <td colSpan={5} className="p-10 text-center text-muted-foreground">
                  {COURSE_STUDENTS_LABELS.NOT_FOUND_MESSAGE}
                </td>
              </tr>
            )}

            {students.map((student) => (
              <CourseStudentRow key={student.id} student={student} />
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
