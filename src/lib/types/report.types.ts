export interface AssignmentStat {
  id: string
  title: string
  score: number | null
  maxScore: number
  courseId: string
  teacherId: string
  submittedAt?: string
  gradedAt?: string
  status: string
}

export interface LessonProgressStat {
  id: string
  title: string
  courseId: string
  teacherId: string
  completedAt: string
  isScheduledToday: boolean
  lateDays?: number
  earlyDays?: number
}

export interface ProgressSummaryJson {
  items: LessonProgressStat[]
  scheduled: number
}

export interface AssignmentDataJson {
  submitted: AssignmentStat[]
  graded: AssignmentStat[]
}

export interface TeacherReportItem {
  id: string
  student: {
    id: string
    name: string | null
    email: string
    image: string | null
  }
  completedLessons: LessonProgressStat[]
  submittedAssignments: AssignmentStat[]
  gradedAssignments: AssignmentStat[]
  scheduledCount: number
  createdAt: Date
  note: string | null
}

export interface ChecklistState {
  attendance?: boolean
  assignment?: boolean
  study?: boolean
  participation?: boolean
  [key: string]: boolean | undefined
}
export interface ReportStudentProfile {
  id: string
  name: string | null
  email: string
  image: string | null
}

export interface TeacherReportItem {
  id: string
  student: ReportStudentProfile
  completedLessons: LessonProgressStat[]
  submittedAssignments: AssignmentStat[]
  gradedAssignments: AssignmentStat[]
  scheduledCount: number
  createdAt: Date
  note: string | null
}

export interface NoteCellProps {
  note: string | null
}

export interface StudentInfoCellProps {
  student: ReportStudentProfile
}

export interface LessonProgressCellProps {
  lessons: LessonProgressStat[]
}

export interface AssignmentActivityCellProps {
  submitted: AssignmentStat[]
  graded: AssignmentStat[]
}
