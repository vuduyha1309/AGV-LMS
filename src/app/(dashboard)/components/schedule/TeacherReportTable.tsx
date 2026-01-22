"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table"
import { AssignmentStat, ChecklistState } from "@/lib/types/report.types"

// Định nghĩa dữ liệu đầu vào
interface ReportData {
  id: string
  student: {
    name: string
    avatarUrl?: string
    email: string
  }
  attendanceRate: string
  progressSummary: string
  assignmentData: AssignmentStat[]
  checklist: ChecklistState
  createdAt: Date
}

interface Props {
  reports: ReportData[]
}

// 1. Cấu hình Mapping: Từ key -> Text hiển thị & Màu sắc
const CHECKLIST_MAPPING: Record<string, { label: string; className: string }> = {
  attendance: {
    label: "Tham gia đầy đủ",
    className: "text-[var(--info)] bg-[var(--info)]/10 border-[var(--info)]/20",
  },
  assignment: {
    label: "Đã nộp bài tập",
    className: "text-[var(--completed)] bg-[var(--completed)]/10 border-[var(--completed)]/20",
  },
  study: {
    label: "Ôn tập bài cũ",
    className: "text-primary bg-primary/10 border-primary/20",
  },
  participation: {
    label: "Thảo luận tích cực",
    className: "text-[var(--warning)] bg-[var(--warning)]/10 border-[var(--warning)]/20",
  },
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
            {/* Cột Checklist mở rộng width để chứa text */}
            <TableHead>Hoạt động đã thực hiện</TableHead>
            <TableHead className="text-right w-[100px]">Thời gian</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.length > 0 ? (
            reports.map((report) => (
              <TableRow key={report.id} className="hover:bg-muted/10 transition-colors">
                {/* 1. Cột Sinh viên */}
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9 border border-border">
                      <AvatarImage src={report.student.avatarUrl} />
                      <AvatarFallback>{report.student.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm text-foreground">
                        {report.student.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground truncate max-w-[120px]">
                        {report.student.email}
                      </span>
                    </div>
                  </div>
                </TableCell>

                {/* 2. Cột Điểm danh & Tiến độ */}
                <TableCell>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-foreground min-w-[30px]">
                        {report.attendanceRate || "0/0"}
                      </span>
                      <span className="text-[10px] text-muted-foreground uppercase font-medium">
                        Điểm danh
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-foreground min-w-[30px]">
                        {report.progressSummary && report.progressSummary.includes("/")
                          ? report.progressSummary
                          : "0/0"}
                      </span>
                      <span className="text-[10px] text-muted-foreground uppercase font-medium">
                        Bài học
                      </span>
                    </div>
                  </div>
                </TableCell>

                {/* 3. Cột Kết quả bài tập */}
                <TableCell>
                  <div className="flex flex-col gap-1.5">
                    {report.assignmentData && report.assignmentData.length > 0 ? (
                      report.assignmentData.map((asg, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 max-w-[180px] text-xs"
                        >
                          <span className="truncate text-foreground" title={asg.title}>
                            {asg.title}
                          </span>
                          <span
                            className={`font-bold px-1.5 py-0.5 rounded ${
                              asg.score !== null
                                ? "bg-[var(--completed)]/10 text-[var(--completed)]"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {asg.score !== null ? `${asg.score}` : "--"}
                          </span>
                        </div>
                      ))
                    ) : (
                      <span className="text-[10px] italic text-muted-foreground/50">
                        Không có bài tập
                      </span>
                    )}
                  </div>
                </TableCell>

                {/* 4. Cột Checklist (HIỂN THỊ TEXT TAG) */}
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(CHECKLIST_MAPPING).map((key) => {
                      // Kiểm tra xem key này có được tick true trong report không
                      const isChecked = report.checklist?.[key as keyof ChecklistState]

                      if (!isChecked) return null

                      const config = CHECKLIST_MAPPING[key]
                      return (
                        <span
                          key={key}
                          className={`
                            text-[10px] font-semibold px-2.5 py-1 rounded-[6px] border
                            whitespace-nowrap shadow-sm
                            ${config.className}
                          `}
                        >
                          {config.label}
                        </span>
                      )
                    })}

                    {/* Hiển thị nếu không tick cái nào */}
                    {!Object.values(report.checklist || {}).some(Boolean) && (
                      <span className="text-[10px] text-muted-foreground italic">
                        Không ghi nhận
                      </span>
                    )}
                  </div>
                </TableCell>

                {/* 5. Cột Thời gian */}
                <TableCell className="text-right">
                  <span className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-md border border-border/50">
                    {new Date(report.createdAt).toLocaleTimeString("vi-VN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} className="h-32 text-center">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <span className="text-sm">Chưa có báo cáo nào hôm nay</span>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
