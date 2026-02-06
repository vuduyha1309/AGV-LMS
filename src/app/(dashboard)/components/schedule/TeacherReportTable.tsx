"use client"

import { TeacherReportRow } from "@/app/(dashboard)/components/schedule/report/teacher-report/TeacherReportRow"
import { EmptyState } from "@/components/shared/empty-state"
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
            <TableRow className="bg-muted/30 hover:bg-muted/30 text-xs uppercase">
              <TableHead className="w-[23%] whitespace-nowrap pl-6">Sinh viên</TableHead>
              <TableHead className="w-[25%] whitespace-nowrap">Bài học hoàn thành</TableHead>
              <TableHead className="w-[17%] whitespace-nowrap text-center px-0">
                Hoạt động bài tập
              </TableHead>
              <TableHead className="w-[25%] whitespace-nowrap">Ghi chú</TableHead>
              <TableHead className="w-[10%] text-right whitespace-nowrap pr-6">Thời gian</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {reports.length > 0 ? (
              reports.map((report) => <TeacherReportRow key={report.id} report={report} />)
            ) : (
              <ReportEmptyState />
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

const ReportEmptyState = () => (
  <TableRow>
    <TableCell colSpan={5} className="h-64">
      <EmptyState
        variant="list"
        title="Không có báo cáo nào"
        description="Chưa có báo cáo nào được gửi trong khoảng thời gian này."
      />
    </TableCell>
  </TableRow>
)
