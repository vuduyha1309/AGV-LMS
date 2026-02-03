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
  lessonId?: string
  link?: string
}
export interface ReportStatsInput {
  completedLessons: LessonProgressStat[]
  submittedAssignments: AssignmentStat[]
  gradedAssignments: AssignmentStat[]
}

export interface LessonProgressStat {
  id: string
  title: string
  courseId: string
  teacherId: string
  completedAt: string
  isScheduledToday: boolean
  lateDays: number
  earlyDays?: number
  link?: string
}

export interface AttendanceInput {
  userId: string
  classSession: {
    courseId: string
    startTime: Date
    course: {
      id: string
      teacherId: string
    }
  } | null
}

export interface SubmissionInput {
  assignmentId: string
  score: number | null
  submittedAt: Date
  gradedAt: Date | null
  assignment: {
    title: string | null
    maxScore: number
    createdBy: string
    lessons: {
      id: string
      module: {
        course: {
          id: string
          teacherId: string
        }
      }
    }[]
  }
  status: string
}

export interface ProgressSummaryJson {
  items: LessonProgressStat[]
  scheduled: number
}

export interface AssignmentDataJson {
  submitted: AssignmentStat[]
  graded: AssignmentStat[]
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

export interface ChecklistState {
  attendance?: boolean
  assignment?: boolean
  study?: boolean
  participation?: boolean
  [key: string]: boolean | undefined
}

export interface NoteCellProps {
  note: string | null
}

export interface StudentInfoCellProps {
  student: ReportStudentProfile
}

export interface AssignmentActivityCellProps {
  submitted: AssignmentStat[]
  graded: AssignmentStat[]
}

export interface LessonProgressCellProps {
  lessons: LessonProgressStat[]
}
