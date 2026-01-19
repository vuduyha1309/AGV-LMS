import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { SUBMISSION_STATUS } from "@/lib/constants"

type Submission = AssignmentDetail["submissions"][number]

interface AssignmentStats {
  submittedCount: number
  averageGrade: number | undefined
}

export function useAssignmentStats(submissions: Submission[]): AssignmentStats {
  const submittedCount = submissions.filter(
    (s: Submission) => s.status !== SUBMISSION_STATUS.SUBMITTED
  ).length

  //only consider submissions that have a grade for average calculation
  const gradedSubmissions = submissions.filter(
    (s: Submission) => s.grade !== null && s.grade !== undefined
  )
  const averageGrade =
    gradedSubmissions.length > 0
      ? gradedSubmissions.reduce((sum: number, s: Submission) => sum + (s.grade || 0), 0) /
        gradedSubmissions.length
      : undefined

  return {
    submittedCount,
    averageGrade,
  }
}
