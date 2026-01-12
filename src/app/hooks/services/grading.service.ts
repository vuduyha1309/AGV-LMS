import { ARRAY_LENGTH } from "@/lib/constants"
import { GradebookAssignmentResult, GradebookStats } from "@/lib/types/course"
import { LessonWithGradebookData } from "@/lib/types/prisma.types"
import { SubmissionStatus } from "@prisma/client"

export function calculateGradebookStats(
  lessons: LessonWithGradebookData[],
  totalStudents: number
): { assignments: GradebookAssignmentResult[]; stats: GradebookStats } {
  let totalGlobalSubmissions = 0
  let totalGlobalPending = 0
  let globalScoreSum = 0
  let globalGradedCount = 0

  const assignments = lessons
    .filter((lesson) => lesson.assignment !== null)
    .map((lesson) => {
      if (!lesson.assignment) {
        throw new Error("Không tìm thấy bài tập cho bài học này.")
      }
      const assignment = lesson.assignment
      const submissions = lesson.submissions

      let currentGradedSum = 0
      let currentGradedCount = 0
      let currentPendingCount = 0

      submissions.forEach((s) => {
        totalGlobalSubmissions++

        if (s.status === SubmissionStatus.PENDING) {
          currentPendingCount++
          totalGlobalPending++
        }

        if (s.score !== null) {
          currentGradedCount++
          currentGradedSum += s.score

          globalGradedCount++
          globalScoreSum += s.score
        }
      })

      const avgScore =
        currentGradedCount > ARRAY_LENGTH.HAS_ITEMS ? currentGradedSum / currentGradedCount : null

      return {
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        assignmentId: assignment.id,
        assignmentTitle: assignment.title,
        assignmentStatus: assignment.assignmentStatus,
        duration: assignment.duration,
        maxScore: assignment.maxScore,
        submittedCount: submissions.length,
        totalStudents,
        avgScore,
        pendingCount: currentPendingCount,
      }
    })

  const stats: GradebookStats = {
    totalAssignments: assignments.length,
    totalSubmissions: totalGlobalSubmissions,
    pendingReview: totalGlobalPending,
    avgScore: globalGradedCount > 0 ? globalScoreSum / globalGradedCount : null,
  }

  return { assignments, stats }
}
