"use client"

import { DayScheduleCard } from "@/app/(dashboard)/components/schedule/DayScheduleCard"
import { ExamScheduleCard } from "@/app/(dashboard)/components/schedule/ExamScheduleCard"
import getTeacherSchedule from "@/app/(dashboard)/data/queries/get-teacher-schedule.query"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import { TEACHER_SCHEDULE_UI } from "@/lib/constants/schedule.constants"
// 👇 Import thêm FormattedExam
import {
  formatExamData,
  groupSchedulesByDate,
  type ExamItem,
  type FormattedExam,
  type ScheduleItem,
} from "@/lib/helpers/schedule.helper"
import { useQuery } from "@blitzjs/rpc"
import React, { Suspense } from "react"

const TeacherScheduleContent = () => {
  const [data] = useQuery(getTeacherSchedule, {})

  const schedules = (data?.schedules || []) as ScheduleItem[]
  const exams = (data?.exams || []) as ExamItem[]

  const groupedSchedules = groupSchedulesByDate(schedules)

  // 👇 Khai báo rõ kiểu trả về là FormattedExam[]
  const formattedExams: FormattedExam[] = formatExamData(exams)

  return (
    <Tabs defaultValue="schedule" className="w-full">
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <TabsList className="bg-muted/60 p-1 rounded-[12px]">
          <TabsTrigger value="schedule" className="rounded-[8px] px-4 py-1.5 font-medium">
            {TEACHER_SCHEDULE_UI.TABS.SCHEDULE}
          </TabsTrigger>
          <TabsTrigger value="exam" className="rounded-[8px] px-4 py-1.5 font-medium">
            {TEACHER_SCHEDULE_UI.TABS.EXAM}
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="schedule" className="space-y-6 mt-0">
        {groupedSchedules.length > 0 ? (
          groupedSchedules.map((day, index) => (
            <DayScheduleCard
              key={index}
              dayName={day.dayName}
              date={day.date}
              sessions={day.sessions as React.ComponentProps<typeof DayScheduleCard>["sessions"]}
            />
          ))
        ) : (
          <div className="text-center py-12 border border-dashed rounded-xl text-muted-foreground">
            {TEACHER_SCHEDULE_UI.PAGE.EMPTY_SCHEDULE}
          </div>
        )}
      </TabsContent>

      <TabsContent value="exam" className="mt-6">
        <ExamScheduleCard exams={formattedExams} />
      </TabsContent>
    </Tabs>
  )
}

export default function TeacherSchedulePage() {
  return (
    <div className="w-full p-6 md:p-8 space-y-8 font-sans">
      <div className="flex flex-col gap-1">
        <h1 className="text-[30px] font-bold tracking-tight">{TEACHER_SCHEDULE_UI.PAGE.TITLE}</h1>
        <p className="text-muted-foreground">{TEACHER_SCHEDULE_UI.PAGE.DESC}</p>
      </div>
      <Suspense
        fallback={<div className="p-8 text-center">{TEACHER_SCHEDULE_UI.PAGE.LOADING}</div>}
      >
        <TeacherScheduleContent />
      </Suspense>
    </div>
  )
}
