"use client"

import { DayScheduleCard } from "@/app/(dashboard)/components/schedule/DayScheduleCard"
import { ExamScheduleCard } from "@/app/(dashboard)/components/schedule/ExamScheduleCard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import { Suspense } from "react"

import getTeacherSchedule from "@/app/(dashboard)/data/queries/get-teacher-schedule.query"
import { useQuery } from "@blitzjs/rpc"

import { format, isSameDay, parseISO } from "date-fns"
import { vi } from "date-fns/locale"

interface ScheduleItem {
  id: string
  title: string
  subTitle?: string
  startTime: Date | string
  endTime: Date | string
  location: string
  instructor: string
  type: string
}

interface ExamItem {
  id: string
  title: string
  subTitle?: string
  startTime: Date | string
  endTime: Date | string
  location: string
  duration: string
  type: string
}

const TeacherScheduleContent = () => {
  const [data] = useQuery(getTeacherSchedule, {})

  const schedules = (data?.schedules || []) as ScheduleItem[]
  const exams = (data?.exams || []) as ExamItem[]

  const toDate = (d: Date | string) => (typeof d === "string" ? parseISO(d) : d)

  const getWeeklySchedule = () => {
    if (!schedules || schedules.length === 0) return []
    const uniqueDates = Array.from(
      new Set(schedules.map((s) => format(toDate(s.startTime), "yyyy-MM-dd")))
    ).sort()

    return uniqueDates.map((dateStr) => {
      const dateObj = parseISO(dateStr)
      const sessionsInDay = schedules.filter((s) => isSameDay(toDate(s.startTime), dateObj))

      return {
        dayName: format(dateObj, "EEEE", { locale: vi }),
        date: format(dateObj, "dd/MM/yyyy"),
        sessions: sessionsInDay.map((s) => ({
          id: s.id,
          startTime: format(toDate(s.startTime), "HH:mm"),
          endTime: format(toDate(s.endTime), "HH:mm"),
          title: s.title,
          subTitle: s.subTitle,
          location: s.location,
          instructor: s.instructor,
          type: s.type,
        })),
      }
    })
  }

  const groupedSchedules = getWeeklySchedule()

  const formattedExams = exams.map((e) => ({
    id: e.id,
    title: e.title,
    subTitle: e.subTitle,
    date: format(toDate(e.startTime), "dd/MM/yyyy"),
    time: `${format(toDate(e.startTime), "HH:mm")} - ${format(toDate(e.endTime), "HH:mm")}`,
    location: e.location,
    duration: e.duration,
    type: e.type,
  }))

  return (
    <Tabs defaultValue="schedule" className="w-full">
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <TabsList className="bg-muted/60 p-1 rounded-[12px]">
          <TabsTrigger value="schedule" className="rounded-[8px] px-4 py-1.5 font-medium">
            Lịch giảng dạy
          </TabsTrigger>
          <TabsTrigger value="exam" className="rounded-[8px] px-4 py-1.5 font-medium">
            Lịch coi thi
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
          <div className="text-center py-12 border border-dashed rounded-xl text-muted-foreground">
            Bạn chưa có lịch dạy nào sắp tới.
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
        <h1 className="text-[30px] font-bold tracking-tight">Lịch trình giảng dạy</h1>
        <p className="text-muted-foreground">Theo dõi toàn bộ lịch dạy và lịch thi của sinh viên</p>
      </div>
      <Suspense fallback={<div className="p-8 text-center">Đang tải dữ liệu...</div>}>
        <TeacherScheduleContent />
      </Suspense>
    </div>
  )
}
