import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"

type Submission = AssignmentDetail["submissions"][number]

interface AssignmentStats {
  submittedCount: number
  averageGrade: number | undefined
}

export function useAssignmentStats(submissions: Submission[]): AssignmentStats {
  const submittedCount = submissions.filter((s: Submission) => s.status !== "PENDING").length

  const averageGrade =
    submissions.length > 0
      ? submissions.reduce((sum: number, s: Submission) => sum + (s.grade || 0), 0) /
        submissions.length
      : undefined

  return {
    submittedCount,
    averageGrade,
  }
}
