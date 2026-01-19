"use client"

import { DayScheduleCard } from "@/app/(dashboard)/components/schedule/DayScheduleCard"
import { ExamScheduleCard } from "@/app/(dashboard)/components/schedule/ExamScheduleCard"
import getMySchedule from "@/app/(dashboard)/data/queries/get-my-schedule.query"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import {
  formatExamData,
  groupSchedulesByDate,
  type ExamItem,
  type ScheduleItem,
} from "@/lib/helpers/schedule.helper"
import { useQuery } from "@blitzjs/rpc"
import { Suspense } from "react"

const ScheduleContent = () => {
  const [data] = useQuery(getMySchedule, {})

  const schedules = (data?.schedules || []) as ScheduleItem[]
  const exams = (data?.exams || []) as ExamItem[]

  const groupedSchedules = groupSchedulesByDate(schedules)
  const formattedExams = formatExamData(exams)

  return (
    <Tabs defaultValue="schedule" className="w-full">
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <TabsList className="bg-muted/60 p-1 rounded-[12px]">
          <TabsTrigger value="schedule" className="rounded-[8px] px-4 py-1.5 font-medium">
            Lịch học
          </TabsTrigger>
          <TabsTrigger value="exam" className="rounded-[8px] px-4 py-1.5 font-medium">
            Lịch thi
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
              sessions={day.sessions}
            />
          ))
        ) : (
          <div className="text-center py-12 border-dashed border rounded-xl text-muted-foreground">
            Bạn chưa có lịch học nào.
          </div>
        )}
      </TabsContent>

      <TabsContent value="exam" className="mt-6">
        <ExamScheduleCard exams={formattedExams} />
      </TabsContent>
    </Tabs>
  )
}

export default function StudentSchedulePage() {
  return (
    <div className="w-full p-6 md:p-8 space-y-8 font-sans">
      <div className="flex flex-col gap-1">
        <h1 className="text-[30px] font-bold tracking-tight">Lịch trình học tập</h1>
        <p className="text-muted-foreground">Thời khóa biểu tự động và lịch thi</p>
      </div>
      <Suspense fallback={<div className="p-8 text-center">Đang tải dữ liệu...</div>}>
        <ScheduleContent />
      </Suspense>
    </div>
  )
}
