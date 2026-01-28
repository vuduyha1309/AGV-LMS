"use client"

import { DayScheduleCard } from "@/app/(dashboard)/components/schedule/DayScheduleCard"
import { ReportDialog } from "@/app/(dashboard)/components/schedule/ReportDialog"
import getMySchedule from "@/app/(dashboard)/data/queries/schedule/get-my-schedule.query"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { DatePicker } from "@/components/ui/date-picker"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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

  const weekRangeText = `${format(
    startOfWeek(viewDate, { weekStartsOn: 1 }),
    STUDENT_SCHEDULE_UI.DATE_FORMAT.WEEK_START,
    { locale: vi }
  )} - ${format(
    endOfWeek(viewDate, { weekStartsOn: 1 }),
    STUDENT_SCHEDULE_UI.DATE_FORMAT.WEEK_END,
    { locale: vi }
  )}`

  return (
    <Tabs defaultValue="schedule" className="w-full">
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
        <TabsList className="bg-muted/60 p-1 rounded-[var(--radius)]">
          <TabsTrigger value="schedule" className="rounded-[8px] px-4 py-1.5 font-medium">
            {STUDENT_SCHEDULE_UI.TABS.SCHEDULE}
          </TabsTrigger>
        </TabsList>
      </div>

      <div className="mb-4 px-1">
        <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
          {STUDENT_SCHEDULE_UI.FILTER.WEEK_PREFIX} {weekRangeText}
        </span>
      </div>

      <TabsContent value="schedule" className="space-y-6 mt-0">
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
      </TabsContent>
    </Tabs>
  )
}

export default function StudentSchedulePage() {
  const [viewDate, setViewDate] = useState<Date | undefined>(new Date())
  const today = new Date()

  return (
    <div className="space-y-6 px-4 lg:px-6">
      <PageHeader
        title={STUDENT_SCHEDULE_UI.PAGE.TITLE}
        description={STUDENT_SCHEDULE_UI.PAGE.DESC}
        rightContent={<ReportDialog date={today} />}
      />

      {/* FILTER BAR */}
      <div className="flex items-center justify-between gap-4 bg-muted/20 p-2 rounded-xl border border-border/40">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-muted-foreground pl-2">
            {STUDENT_SCHEDULE_UI.FILTER.LABEL}
          </span>
          <DatePicker date={viewDate} setDate={setViewDate} />
        </div>

        <button
          onClick={() => setViewDate(new Date())}
          className="text-xs text-primary hover:underline font-medium pr-2"
        >
          {STUDENT_SCHEDULE_UI.FILTER.RESET_BTN}
        </button>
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
