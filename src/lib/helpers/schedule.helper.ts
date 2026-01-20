import { ExamType, ScheduleType } from "@/lib/constants/schedule.constants"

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

export const groupSchedulesByDate = (schedules: ScheduleItem[]) => {
  const groups: Record<string, ScheduleItem[]> = {}

  schedules.forEach((s) => {
    const dateKey = new Date(s.startTime).toISOString().split("T")[0]

    if (!groups[dateKey]) {
      groups[dateKey] = []
    }
    groups[dateKey].push(s)
  })

  return Object.keys(groups)
    .sort()
    .map((dateKey) => {
      const dateObj = new Date(dateKey)

      // Format: "Thứ Hai"
      const dayName = dateObj.toLocaleDateString("vi-VN", { weekday: "long" })
      const capitalizedDayName = dayName.charAt(0).toUpperCase() + dayName.slice(1)

      // Format: "20/11"
      const dateStr = dateObj.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" })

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
