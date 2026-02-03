"use client"

import { AssignmentActivityCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/AssignmentActivityCell"
import { LessonProgressCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/LessonProgressCell"
import { NoteCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/NoteCell"
import { ReportDetailDialog } from "@/app/(dashboard)/components/schedule/report/teacher-report/ReportDetailDialog"
import { StudentInfoCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/StudentInfoCell"
import { TableCell, TableRow } from "@/components/ui/table"
import { TeacherReportItem } from "@/lib/types/report.types"
import { useState } from "react"

interface TeacherReportRowProps {
  report: TeacherReportItem
}

export const TeacherReportRow = ({ report }: TeacherReportRowProps) => {
  const { student, completedLessons, submittedAssignments, gradedAssignments, note, createdAt } =
    report

  const [isDetailOpen, setIsDetailOpen] = useState(false)

  // Format thời gian hiển thị trong bảng
  const formattedTime = new Date(createdAt).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <>
      <TableRow className="hover:bg-muted/10 transition-colors border-b border-border group">
        {/* 1. Thông tin sinh viên + Nút xem chi tiết (Truyền callback vào đây) */}
        <StudentInfoCell student={student} onViewDetail={() => setIsDetailOpen(true)} />

        {/* 2. Tiến độ bài học */}
        <LessonProgressCell lessons={completedLessons} />

        {/* 3. Hoạt động bài tập */}
        <AssignmentActivityCell submitted={submittedAssignments} graded={gradedAssignments} />

        {/* 4. Ghi chú */}
        <NoteCell note={note} />

        <TableCell className="text-right align-middle py-4 pr-6">
          <span className="text-xs font-mono text-muted-foreground bg-muted/50 px-2 py-1 rounded border border-border">
            {formattedTime}
          </span>
        </TableCell>
      </TableRow>

      <ReportDetailDialog report={report} open={isDetailOpen} onOpenChange={setIsDetailOpen} />
    </>
  )
}
