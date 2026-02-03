"use client"

import { DayScheduleCard } from "@/app/(dashboard)/components/schedule/DayScheduleCard"
import { ReportDialog } from "@/app/(dashboard)/components/schedule/ReportDialog"
import getMySchedule from "@/app/(dashboard)/data/queries/schedule/get-my-schedule.query"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { DatePicker } from "@/components/ui/date-picker"
import { STUDENT_SCHEDULE_UI } from "@/lib/constants/schedule.constants"
import { filterSchedulesByWeek, groupSchedulesByDate } from "@/lib/helpers/schedule.helper"
import { type ScheduleItem } from "@/lib/types/scheduler.types"
import { useQuery } from "@blitzjs/rpc"
import { endOfWeek, format, startOfWeek } from "date-fns"
import { vi } from "date-fns/locale"
import React, { Suspense, useMemo, useState } from "react"

interface ScheduleContentProps {
  viewDate: Date
}

const ScheduleContent = ({ viewDate }: ScheduleContentProps) => {
  const [data] = useQuery(getMySchedule, {})

  const groupedSchedules = useMemo(() => {
    const list = (data?.schedules || []) as ScheduleItem[]
    return groupSchedulesByDate(list)
  }, [data?.schedules])

  const weeklySchedules = useMemo(() => {
    return filterSchedulesByWeek(groupedSchedules, viewDate)
  }, [groupedSchedules, viewDate])

  return (
    <div className="space-y-6">
      {weeklySchedules.length > 0 ? (
        weeklySchedules.map((daySchedule, index) => (
          <DayScheduleCard
            key={index}
            dayName={daySchedule.dayName}
            date={daySchedule.date}
            sessions={
              daySchedule.sessions as React.ComponentProps<typeof DayScheduleCard>["sessions"]
            }
          />
        ))
      ) : (
        <div className="text-center py-12 border border-dashed border-border rounded-[var(--radius)] text-muted-foreground bg-muted/5">
          <p className="mb-2">{STUDENT_SCHEDULE_UI.EMPTY.TITLE}</p>
          <p className="text-xs opacity-70">{STUDENT_SCHEDULE_UI.EMPTY.DESC}</p>
        </div>
      )}
    </div>
  )
}

export default function StudentSchedulePage() {
  const [viewDate, setViewDate] = useState<Date | undefined>(new Date())
  const today = new Date()

  const weekRangeText = useMemo(() => {
    const date = viewDate || new Date()
    return `${format(
      startOfWeek(date, { weekStartsOn: 1 }),
      STUDENT_SCHEDULE_UI.DATE_FORMAT.WEEK_START,
      { locale: vi }
    )} - ${format(endOfWeek(date, { weekStartsOn: 1 }), STUDENT_SCHEDULE_UI.DATE_FORMAT.WEEK_END, {
      locale: vi,
    })}`
  }, [viewDate])

  return (
    <div className="space-y-6 px-4 lg:px-6">
      <PageHeader
        title={STUDENT_SCHEDULE_UI.PAGE.TITLE}
        description={STUDENT_SCHEDULE_UI.PAGE.DESC}
        rightContent={<ReportDialog date={today} />}
      />

      {/* FILTER BAR */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-muted/20 p-2 rounded-xl border border-border/40">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-sm font-medium text-muted-foreground pl-2 whitespace-nowrap">
            {STUDENT_SCHEDULE_UI.FILTER.LABEL}
          </span>
          <DatePicker date={viewDate} setDate={setViewDate} />
        </div>

        <div className="px-2 w-full sm:w-auto text-right sm:text-left">
          <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full inline-block border border-primary/20">
            {STUDENT_SCHEDULE_UI.FILTER.WEEK_PREFIX} {weekRangeText}
          </span>
        </div>
      </div>

      {/* CONTENT & LOADING */}
      <Suspense
        fallback={
          <DashboardLoading
            message={STUDENT_SCHEDULE_UI.LOADING}
            className="min-h-[400px] border border-dashed border-border/50 rounded-[22px]"
            showLogo={false}
          />
        }
      >
        <ScheduleContent viewDate={viewDate || new Date()} />
      </Suspense>
    </div>
  )
}
