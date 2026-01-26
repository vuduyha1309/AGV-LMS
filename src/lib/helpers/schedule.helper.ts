import { ExamType, ScheduleType, TEACHER_SCHEDULE_UI } from "@/lib/constants/schedule.constants"

import { ReportFilterType } from "@/lib/types/scheduler.types"
import {
  endOfDay,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from "date-fns"
import { vi } from "date-fns/locale"

export interface ScheduleItem {
  id: string
  title: string
  subTitle: string
  startTime: Date
  endTime: Date
  location: string
  instructor: string
  type: string
}

export interface ExamItem {
  id: string
  title: string
  subTitle?: string
  startTime: Date
  endTime: Date
  location: string
  duration: string
  type: string
}

export interface FormattedExam {
  id: string
  title: string
  subTitle: string | undefined
  date: string
  time: string
  location: string
  duration: string
  type: ExamType
}

const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
}

export const calculateReportDateRange = (date: Date, type: ReportFilterType) => {
  const d = new Date(date)
  let fromDate = d
  let toDate = d

  switch (type) {
    case "DAY":
      fromDate = startOfDay(d)
      toDate = endOfDay(d)
      break
    case "WEEK":
      fromDate = startOfWeek(d, { weekStartsOn: 1 })
      toDate = endOfWeek(d, { weekStartsOn: 1 })
      break
    case "MONTH":
      fromDate = startOfMonth(d)
      toDate = endOfMonth(d)
      break
    case "YEAR":
      fromDate = startOfYear(d)
      toDate = endOfYear(d)
      break
    case "ALL":
      fromDate = new Date(0)
      toDate = new Date(2100, 0, 1)
      break
  }

  return { fromDate, toDate }
}

export const getReportRangeLabel = (date: Date | undefined, type: ReportFilterType): string => {
  if (!date) return ""
  const d = new Date(date)

  switch (type) {
    case "DAY":
      return `${TEACHER_SCHEDULE_UI.RANGE_PREFIX.DAY} ${format(
        d,
        TEACHER_SCHEDULE_UI.DATE_FORMAT.DAY,
        { locale: vi }
      )}`

    case "WEEK":
      const start = startOfWeek(d, { weekStartsOn: 1 })
      const end = endOfWeek(d, { weekStartsOn: 1 })
      return `${TEACHER_SCHEDULE_UI.RANGE_PREFIX.WEEK} ${format(
        start,
        TEACHER_SCHEDULE_UI.DATE_FORMAT.WEEK_START,
        { locale: vi }
      )} - ${format(end, TEACHER_SCHEDULE_UI.DATE_FORMAT.WEEK_END, {
        locale: vi,
      })}`

    case "MONTH":
      return `${TEACHER_SCHEDULE_UI.RANGE_PREFIX.MONTH} ${format(
        d,
        TEACHER_SCHEDULE_UI.DATE_FORMAT.MONTH,
        { locale: vi }
      )}`

    case "YEAR":
      return `${TEACHER_SCHEDULE_UI.RANGE_PREFIX.YEAR} ${format(
        d,
        TEACHER_SCHEDULE_UI.DATE_FORMAT.YEAR,
        { locale: vi }
      )}`

    case "ALL":
      return TEACHER_SCHEDULE_UI.RANGE_PREFIX.ALL

    default:
      return ""
  }
}

export const groupSchedulesByDate = (schedules: ScheduleItem[]) => {
  const groups: Record<string, ScheduleItem[]> = {}

  schedules.forEach((s) => {
    const dateKey = format(new Date(s.startTime), "yyyy-MM-dd")

    if (!groups[dateKey]) {
      groups[dateKey] = []
    }
    groups[dateKey]?.push(s)
  })

  return Object.keys(groups)
    .sort()
    .map((dateKey) => {
      const dateObj = new Date(dateKey)

      const dayName = dateObj.toLocaleDateString("vi-VN", { weekday: "long" })
      const capitalizedDayName = dayName.charAt(0).toUpperCase() + dayName.slice(1)

      const dateStr = dateObj.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })

      const sessions =
        groups[dateKey]?.map((s) => ({
          id: s.id,
          title: s.title,
          subTitle: s.subTitle,
          startTime: formatTime(s.startTime),
          endTime: formatTime(s.endTime),
          time: formatTime(s.startTime),
          location: s.location,
          instructor: s.instructor,
          type: (s.type as ScheduleType) || "LECTURE",
        })) || []

      return {
        dayName: capitalizedDayName,
        date: dateStr,
        sessions: sessions,
      }
    })
}

export const formatExamData = (exams: ExamItem[]): FormattedExam[] => {
  return exams.map((exam) => {
    const startDate = new Date(exam.startTime)

    return {
      id: exam.id,
      title: exam.title,
      subTitle: exam.subTitle,
      date: startDate.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
      time: startDate.toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      location: exam.location,
      duration: exam.duration,
      type: (exam.type as ExamType) || "FINAL",
    }
  })
}
