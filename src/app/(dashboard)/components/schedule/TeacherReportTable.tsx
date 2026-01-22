"use client"

import { TeacherReportRow } from "@/app/(dashboard)/components/schedule/report/TeacherReportRow"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table"
import { TEACHER_REPORT_CONFIG } from "@/lib/constants/report.constants"
import { TeacherReportItem } from "@/lib/types/report.types"

interface Props {
  reports: TeacherReportItem[]
}

export const TeacherReportTable = ({ reports }: Props) => {
  return (
    <div className="rounded-[22px] border border-border/60 bg-card overflow-hidden shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30 hover:bg-muted/30">
            <TableHead className="w-[220px]">Sinh viên</TableHead>
            <TableHead className="w-[150px]">Điểm danh / Tiến độ</TableHead>
            <TableHead className="w-[200px]">Kết quả học tập</TableHead>
            <TableHead>Hoạt động đã thực hiện</TableHead>
            <TableHead className="text-right w-[100px]">Thời gian</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {reports.length > 0 ? (
            reports.map((report) => <TeacherReportRow key={report.id} report={report} />)
          ) : (
            <EmptyState />
          )}
        </TableBody>
      </Table>
    </div>
  )
}

const EmptyState = () => (
  <TableRow>
    <TableCell colSpan={5} className="h-32 text-center">
      <div className="flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-sm">{TEACHER_REPORT_CONFIG.MESSAGES.EMPTY_DATA}</span>
      </div>
    </TableCell>
  </TableRow>
)
