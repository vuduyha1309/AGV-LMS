"use client"

import { TeacherReportTable } from "@/app/(dashboard)/components/schedule/TeacherReportTable"
import getTeacherReports from "@/app/(dashboard)/data/queries/schedule/get-teacher-reports.query"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TEACHER_SCHEDULE_UI } from "@/lib/constants/schedule.constants"
import { getReportRangeLabel } from "@/lib/helpers/schedule.helper"
import { ReportFilterType } from "@/lib/types/scheduler.types"
import { useQuery } from "@blitzjs/rpc"
import { Suspense, useState } from "react"

const ReportContent = ({ date, type }: { date: Date; type: ReportFilterType }) => {
  const [reports] = useQuery(getTeacherReports, { date, type })
  return <TeacherReportTable reports={reports || []} />
}

export default function TeacherSchedulePage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [filterType, setFilterType] = useState<ReportFilterType>("DAY")

  return (
    <div className="px-4 lg:px-6 space-y-6">
      <PageHeader
        title={TEACHER_SCHEDULE_UI.PAGE.TITLE}
        description={TEACHER_SCHEDULE_UI.PAGE.DESC}
      />

      {/* FILTER TOOLBAR  */}
      <div className="flex flex-col xl:flex-row justify-between gap-4 xl:items-center bg-card border border-border/50 p-4 rounded-xl shadow-sm">
        {/* Info Banner */}
        <div>
          <span className="text-sm font-medium text-primary bg-primary/5 px-3 py-1.5 rounded-md border border-primary/10">
            {TEACHER_SCHEDULE_UI.FILTER.VIEWING_LABEL} {getReportRangeLabel(date, filterType)}
          </span>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <Select
            value={filterType}
            onValueChange={(val) => setFilterType(val as ReportFilterType)}
          >
            <SelectTrigger className="w-[140px] h-9 border-border bg-muted/20">
              <SelectValue placeholder={TEACHER_SCHEDULE_UI.FILTER.TYPE_PLACEHOLDER} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="DAY">{TEACHER_SCHEDULE_UI.FILTER.TYPES.DAY}</SelectItem>
              <SelectItem value="WEEK">{TEACHER_SCHEDULE_UI.FILTER.TYPES.WEEK}</SelectItem>
              <SelectItem value="MONTH">{TEACHER_SCHEDULE_UI.FILTER.TYPES.MONTH}</SelectItem>
              <SelectItem value="YEAR">{TEACHER_SCHEDULE_UI.FILTER.TYPES.YEAR}</SelectItem>
              <SelectItem value="ALL">{TEACHER_SCHEDULE_UI.FILTER.TYPES.ALL}</SelectItem>
            </SelectContent>
          </Select>

          {filterType !== "ALL" && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground whitespace-nowrap hidden sm:inline-block pl-2">
                {TEACHER_SCHEDULE_UI.FILTER.DATE_LABEL}
              </span>
              <DatePicker date={date} setDate={setDate} />
            </div>
          )}
        </div>
      </div>

      {/* TABLE CONTENT */}
      <Suspense
        fallback={
          <DashboardLoading
            message={TEACHER_SCHEDULE_UI.LOADING}
            className="min-h-[300px] border border-dashed border-border/50 rounded-[22px]"
            showLogo={false}
          />
        }
      >
        <ReportContent date={date || new Date()} type={filterType} />
      </Suspense>
    </div>
  )
}
