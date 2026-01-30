"use client"

import { AssignmentActivityCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/AssignmentActivityCell"
import { LessonProgressCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/LessonProgressCell"
import { NoteCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/NoteCell"
import { ReportDetailDialog } from "@/app/(dashboard)/components/schedule/report/teacher-report/ReportDetailDialog"
import { StudentInfoCell } from "@/app/(dashboard)/components/schedule/report/teacher-report/StudentInfoCell"
import { Button } from "@/components/ui/button"
import { TableCell, TableRow } from "@/components/ui/table"
import { TeacherReportItem } from "@/lib/types/report.types"
import { Eye } from "lucide-react"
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
      <TableRow className="hover:bg-muted/10 transition-colors border-b border-border">
        {/* 1. Thông tin sinh viên */}
        <StudentInfoCell student={student} />

        {/* 2. Tiến độ bài học */}
        <LessonProgressCell lessons={completedLessons} />

        {/* 3. Hoạt động bài tập */}
        <AssignmentActivityCell submitted={submittedAssignments} graded={gradedAssignments} />

        {/* 4. Ghi chú (Bản rút gọn) */}
        <NoteCell note={note} />

        {/* 5. Actions & Thời gian */}
        <TableCell className="text-right align-top py-4">
          <div className="flex flex-col items-end gap-2">
            <span className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded border border-border">
              {formattedTime}
            </span>

            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-primary hover:text-primary hover:bg-primary/10 rounded-full transition-colors"
              onClick={() => setIsDetailOpen(true)}
              title="Xem chi tiết báo cáo"
            >
              <Eye size={16} />
            </Button>
          </div>
        </TableCell>
      </TableRow>

      {/* Dialog Chi Tiết đã được tách ra */}
      <ReportDetailDialog report={report} open={isDetailOpen} onOpenChange={setIsDetailOpen} />
    </>
  )
}
