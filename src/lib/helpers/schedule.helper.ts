import { ExamType, ScheduleType, TEACHER_SCHEDULE_UI } from "@/lib/constants/schedule.constants"

import {
  ExamItem,
  FormattedExam,
  FormattedSession,
  GroupedSchedule,
  ReportFilterType,
  ScheduleItem,
} from "@/lib/types/scheduler.types"
import {
  endOfDay,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  isWithinInterval,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from "date-fns"

const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
}

export const groupSchedulesByDate = (schedules: ScheduleItem[]): GroupedSchedule[] => {
  const groups: Record<string, ScheduleItem[]> = {}

  // 1. Group by Date Key (YYYY-MM-DD)
  schedules.forEach((item) => {
    const dateKey = new Date(item.startTime).toDateString()
    if (!groups[dateKey]) {
      groups[dateKey] = []
    }
    groups[dateKey]?.push(item)
  })

  // 2. Sort keys and format
  return Object.keys(groups)
    .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
    .map((dateKey) => {
      const dateObj = new Date(dateKey)
      const dayName = dateObj.toLocaleDateString("vi-VN", { weekday: "long" })
      const capitalizedDayName = dayName.charAt(0).toUpperCase() + dayName.slice(1)

      const dateStr = dateObj.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })

      const sessions: FormattedSession[] =
        groups[dateKey]?.map((s) => ({
          id: s.id,
          title: s.title,
          subTitle: s.subTitle,
          startTime: formatTime(s.startTime),
          endTime: formatTime(s.endTime),
          location: s.location,
          instructor: s.instructor,
          type: (s.type as ScheduleType) || "LECTURE",
          courseId: s.courseId,
        })) || []

      return {
        dayName: capitalizedDayName,
        date: dateStr,
        sessions: sessions,
      }
    })
}

export const filterSchedulesByWeek = (
  groupedSchedules: GroupedSchedule[],
  viewDate: Date
): GroupedSchedule[] => {
  const start = startOfWeek(viewDate, { weekStartsOn: 1 })
  const end = endOfWeek(viewDate, { weekStartsOn: 1 })

  return groupedSchedules.filter((group) => {
    try {
      const parts = group.date.includes("/") ? group.date.split("/") : group.date.split("-")

      const d = parseInt(parts[0] || "1")
      const m = parseInt(parts[1] || "1") - 1
      const y = parts.length > 2 ? parseInt(parts[2] || "2024") : new Date().getFullYear()

      const itemDate = new Date(y, m, d)

      return isWithinInterval(itemDate, { start, end })
    } catch (e) {
      return false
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
      time: formatTime(startDate),
      location: exam.location,
      duration: exam.duration,
      type: (exam.type as ExamType) || "MIDTERM",
      courseId: exam.courseId,
    }
  })
}

export const calculateReportDateRange = (date: Date, type: ReportFilterType) => {
  let fromDate = new Date(date)
  let toDate = new Date(date)

  switch (type) {
    case "DAY":
      fromDate = startOfDay(date)
      toDate = endOfDay(date)
      break
    case "WEEK":
      fromDate = startOfWeek(date, { weekStartsOn: 1 })
      toDate = endOfWeek(date, { weekStartsOn: 1 })
      break
    case "MONTH":
      fromDate = startOfMonth(date)
      toDate = endOfMonth(date)
      break
    case "YEAR":
      fromDate = startOfYear(date)
      toDate = endOfYear(date)
      break
    case "ALL":
      fromDate = new Date(0)
      toDate = new Date(8640000000000000)
      break
  }
  return { fromDate, toDate }
}

export const getReportRangeLabel = (date: Date | undefined, type: ReportFilterType) => {
  if (!date && type !== "ALL") return ""

  const d = date || new Date()
  const { RANGE_PREFIX, DATE_FORMAT } = TEACHER_SCHEDULE_UI

  switch (type) {
    case "DAY":
      return `${RANGE_PREFIX.DAY} ${format(d, DATE_FORMAT.DAY)}`
    case "WEEK":
      const start = startOfWeek(d, { weekStartsOn: 1 })
      const end = endOfWeek(d, { weekStartsOn: 1 })
      return `${RANGE_PREFIX.WEEK} ${format(start, DATE_FORMAT.WEEK_START)} - ${format(
        end,
        DATE_FORMAT.WEEK_END
      )}`
    case "MONTH":
      return `${RANGE_PREFIX.MONTH} ${format(d, DATE_FORMAT.MONTH)}`
    case "YEAR":
      return `${RANGE_PREFIX.YEAR} ${format(d, DATE_FORMAT.YEAR)}`
    case "ALL":
      return RANGE_PREFIX.ALL
    default:
      return ""
  }
}
