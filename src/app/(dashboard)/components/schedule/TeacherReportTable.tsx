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
import Image from "next/image"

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
    <TableCell colSpan={5} className="h-64 text-center">
      <div className="flex flex-col items-center justify-center p-6">
        <div className="relative w-24 h-24 mb-4 opacity-60">
          <Image src="/Group 62489.svg" alt="No Reports" fill className="object-contain" />
        </div>
        <p className="text-sm font-medium text-foreground">Không có báo cáo nào</p>
        <p className="text-xs text-muted-foreground mt-1">
          Chưa có báo cáo nào được gửi trong khoảng thời gian này.
        </p>
      </div>
    </TableCell>
  </TableRow>
)
