"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useQuery } from "@blitzjs/rpc"
import React, { Suspense, useMemo, useState } from "react"

import { DayScheduleCard } from "@/app/(dashboard)/components/schedule/DayScheduleCard"
import { ReportDialog } from "@/app/(dashboard)/components/schedule/ReportDialog"
import getMySchedule from "@/app/(dashboard)/data/queries/get-my-schedule.query"
import { DatePicker } from "@/components/ui/date-picker"
import { STUDENT_SCHEDULE_UI } from "@/lib/constants/schedule.constants"
import { groupSchedulesByDate, type ScheduleItem } from "@/lib/helpers/schedule.helper"
import { endOfWeek, format, isWithinInterval, startOfWeek } from "date-fns"
import { vi } from "date-fns/locale"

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
    const start = startOfWeek(viewDate, { weekStartsOn: 1 })
    const end = endOfWeek(viewDate, { weekStartsOn: 1 })

    return groupedSchedules.filter((group) => {
      try {
        const parts = group.date.includes("/") ? group.date.split("/") : group.date.split("-")
        const d = parseInt(parts[0])
        const m = parseInt(parts[1]) - 1
        const y = parts.length > 2 ? parseInt(parts[2]) : new Date().getFullYear()

        const itemDate = new Date(y, m, d)

        return isWithinInterval(itemDate, { start, end })
      } catch (e) {
        return false
      }
    })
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
    <div className="w-full p-6 md:p-8 space-y-8 font-sans">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-[30px] font-bold tracking-tight text-foreground">
            {STUDENT_SCHEDULE_UI.PAGE.TITLE}
          </h1>
          <p className="text-muted-foreground">{STUDENT_SCHEDULE_UI.PAGE.DESC}</p>
        </div>

        <div className="flex-shrink-0">
          <ReportDialog date={today} />
        </div>
      </div>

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

      {/* CONTENT */}
      <Suspense fallback={<div>{STUDENT_SCHEDULE_UI.LOADING}</div>}>
        <ScheduleContent viewDate={viewDate || new Date()} />
      </Suspense>
    </div>
  )
}
