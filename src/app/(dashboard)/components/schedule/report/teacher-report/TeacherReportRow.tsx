"use client"

import { AssignmentActivityCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/AssignmentActivityCell"
import { LessonProgressCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/LessonProgressCell"
import { NoteCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/NoteCell"
import { StudentInfoCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/StudentInfoCell"
import { TableCell, TableRow } from "@/components/ui/table"
import { TeacherReportItem } from "@/lib/types/report.types"

interface TeacherReportRowProps {
  report: TeacherReportItem
}

export const TeacherReportRow = ({ report }: TeacherReportRowProps) => {
  const { student, completedLessons, submittedAssignments, gradedAssignments, note, createdAt } =
    report

  const formattedTime = new Date(createdAt).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <TableRow className="hover:bg-muted/10 transition-colors">
      <StudentInfoCell student={student} />

      <LessonProgressCell lessons={completedLessons} />

      <AssignmentActivityCell submitted={submittedAssignments} graded={gradedAssignments} />

      <NoteCell note={note} />

      <TableCell className="text-right align-top py-4">
        <span className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-md border border-border/50 whitespace-nowrap">
          {formattedTime}
        </span>
      </TableCell>
    </TableRow>
  )
}
