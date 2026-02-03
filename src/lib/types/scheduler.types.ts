import { ExamType, ScheduleType } from "@/lib/constants/schedule.constants"
export interface LessonInput {
  id: string
  title: string
  duration: number | null
  moduleId: string
}

export interface ScheduledSession {
  startTime: Date
  endTime: Date
  lessons: LessonInput[]
  moduleId: string
}

export interface BusySlot {
  start: Date
  end: Date
}

export interface ScheduleResult {
  sessions: ScheduledSession[]
  examDate: Date
}
export type ReportFilterType = "DAY" | "WEEK" | "MONTH" | "YEAR" | "ALL"

export interface ScheduleItem {
  id: string
  title: string
  subTitle: string
  startTime: Date
  endTime: Date
  location: string
  instructor: string
  type: string
  courseId: string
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
  courseId: string
}

export interface FormattedSession {
  id: string
  title: string
  subTitle: string
  startTime: string
  endTime: string
  location: string
  instructor: string
  type: ScheduleType
}

export interface GroupedSchedule {
  dayName: string
  date: string
  sessions: FormattedSession[]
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
  courseId: string
}
