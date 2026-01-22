"use client"

import { TeacherReportTable } from "@/app/(dashboard)/components/schedule/TeacherReportTable"
import getTeacherReports from "@/app/(dashboard)/data/queries/get-teacher-reports.query"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import { AssignmentStat, ChecklistState } from "@/lib/types/report.types"
import { useQuery } from "@blitzjs/rpc"
import { Suspense, useState } from "react"

import { DatePicker } from "@/app/components/ui/date-picker"

const ReportContent = ({ date }: { date: Date }) => {
  const [reports] = useQuery(getTeacherReports, { date })

  const formattedReports = (reports || []).map((r) => ({
    id: r.id,
    student: {
      name: r.student.name || "Không tên",
      email: r.student.email || "",
      avatarUrl: r.student.image || undefined,
    },
    attendanceRate: r.attendanceRate || "0/0",
    progressSummary: r.progressSummary || "0/0",
    checklist: r.checklist as unknown as ChecklistState,
    assignmentData: r.assignmentData as unknown as AssignmentStat[],
    createdAt: r.createdAt,
  }))

  return <TeacherReportTable reports={formattedReports} />
}

export default function TeacherSchedulePage() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <div className="w-full p-6 md:p-8 space-y-8 font-sans">
      <div className="flex flex-col gap-1">
        <h1 className="text-[30px] font-bold tracking-tight text-foreground">
          Quản lý Lịch trình & Báo cáo
        </h1>
        <p className="text-muted-foreground">Theo dõi toàn bộ lịch dạy và lịch thi của sinh viên</p>
      </div>

      <Tabs defaultValue="report" className="w-full">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <TabsList className="bg-muted/60 p-1 rounded-[var(--radius)]">
            <TabsTrigger value="report" className="rounded-[8px] px-4 py-1.5 font-medium">
              Báo cáo ngày
            </TabsTrigger>
            <TabsTrigger value="exam" className="rounded-[8px] px-4 py-1.5 font-medium">
              Lịch coi thi
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Lọc theo ngày:</span>

            <DatePicker date={date} setDate={setDate} />
          </div>
        </div>

        <TabsContent value="report" className="mt-6">
          <Suspense
            fallback={
              <div className="w-full h-40 flex items-center justify-center text-muted-foreground bg-muted/10 rounded-[22px] border border-dashed">
                Đang tải dữ liệu báo cáo...
              </div>
            }
          >
            <ReportContent date={date || new Date()} />
          </Suspense>
        </TabsContent>

        <TabsContent value="exam" className="mt-6">
          <div className="text-center text-muted-foreground py-10 bg-muted/10 rounded-[22px] border border-dashed">
            Chức năng lịch coi thi đang phát triển
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
