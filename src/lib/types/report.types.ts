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
