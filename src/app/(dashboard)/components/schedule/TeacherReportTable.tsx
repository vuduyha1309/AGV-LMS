"use client"

import { TeacherReportRow } from "@/app/(dashboard)/components/schedule/report/teacher-report/TeacherReportRow"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TeacherReportItem } from "@/lib/types/report.types"

interface Props {
  reports: TeacherReportItem[]
}

export const TeacherReportTable = ({ reports }: Props) => {
  return (
    <div className="rounded-[22px] border border-border/60 bg-card overflow-hidden shadow-sm">
      <div className="w-full overflow-x-auto">
        <Table className="min-w-[1000px]">
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/30">
              <TableHead className="w-[250px] whitespace-nowrap">Sinh viên</TableHead>
              <TableHead className="w-[250px] whitespace-nowrap">Bài học hoàn thành</TableHead>
              <TableHead className="whitespace-nowrap">Hoạt động bài tập</TableHead>
              <TableHead className="min-w-[200px] whitespace-nowrap">Ghi chú</TableHead>
              <TableHead className="text-right w-[120px] whitespace-nowrap">Thời gian</TableHead>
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
    </div>
  )
}

const EmptyState = () => (
  <TableRow>
    <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
      Chưa có báo cáo nào trong khoảng thời gian này.
    </TableCell>
  </TableRow>
)
