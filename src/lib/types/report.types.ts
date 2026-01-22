export interface ChecklistState {
  attendance: boolean
  assignment: boolean
  study: boolean
  participation: boolean
}

export interface AssignmentStat {
  title: string
  score: number | null
  maxScore: number
}

export interface ReportStats {
  attendanceRate: string
  presentPercent: number
  progressSummary: string
  assignmentData: AssignmentStat[]
  existingReport?: {
    checklist: unknown
  }
}
export interface StudentInfo {
  name: string
  avatarUrl?: string
  email: string
}

export interface TeacherReportItem {
  id: string
  student: StudentInfo
  attendanceRate: string
  progressSummary: string
  assignmentData: AssignmentStat[]
  checklist: ChecklistState
  createdAt: Date
}
