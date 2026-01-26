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
