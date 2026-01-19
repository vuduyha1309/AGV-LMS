// src/lib/helpers/schedule.helper.ts

import { format, isSameDay, parseISO } from "date-fns"
import { vi } from "date-fns/locale"

// Define types here or import from your schema file
export interface ScheduleItem {
  id: string
  title: string
  subTitle?: string
  startTime: Date | string
  endTime: Date | string
  location: string
  instructor: string
  type: string
}

export interface ExamItem {
  id: string
  title: string
  subTitle?: string
  startTime: Date | string
  endTime: Date | string
  location: string
  duration: string
  type: string
}

const toDate = (d: Date | string) => (typeof d === "string" ? parseISO(d) : d)

export const groupSchedulesByDate = (schedules: ScheduleItem[]) => {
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

export const formatExamData = (exams: ExamItem[]) => {
  if (!exams || exams.length === 0) return []

  return exams.map((e) => ({
    id: e.id,
    title: e.title,
    subTitle: e.subTitle,
    date: format(toDate(e.startTime), "dd/MM/yyyy"),
    time: `${format(toDate(e.startTime), "HH:mm")} - ${format(toDate(e.endTime), "HH:mm")}`,
    location: e.location,
    duration: e.duration,
    type: e.type,
  }))
}
