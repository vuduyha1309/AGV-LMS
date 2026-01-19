import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { SubmissionStatus } from "@prisma/client"

type Submission = AssignmentDetail["submissions"][number]

interface AssignmentStats {
  submittedCount: number
  averageGrade: number | undefined
}

export function useAssignmentStats(submissions: Submission[]): AssignmentStats {
  const submittedCount = submissions.filter(
    (s: Submission) => s.status !== SubmissionStatus.SUBMITTED
  ).length

  // Chỉ tính điểm trung bình từ những submission đã được chấm (có điểm)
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
