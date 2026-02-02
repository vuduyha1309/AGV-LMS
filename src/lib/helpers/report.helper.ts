import { ReportStatsInput } from "@/lib/types/report.types"

export const calculateProgressPercentage = (summary: string | null | undefined): number => {
  if (!summary || !summary.includes("/")) return 0
  const [done, total] = summary.split("/").map((n) => parseInt(n, 10))
  if (done === undefined || total === undefined) return 0
  if (isNaN(done) || isNaN(total) || total <= 0) return 0
  return Math.round((done / total) * 100)
}

export const parseLearningProgress = (summary: string | null | undefined) => {
  const DEFAULT = { percent: 0, display: "0/0" }
  if (!summary || !summary.includes("/")) {
    return DEFAULT
  }
  const [done, total] = summary.split("/").map(Number)
  if (done === undefined || total === undefined || isNaN(done) || isNaN(total) || total <= 0) {
    return DEFAULT
  }
  return {
    percent: (done / total) * 100,
    display: summary,
  }
}

export const prepareReportSnapshots = (stats: ReportStatsInput, scheduledCount: number) => {
  const progressSummaryJson = {
    items: stats.completedLessons,
    scheduled: scheduledCount,
  }

  const assignmentDataJson = {
    submitted: stats.submittedAssignments,
    graded: stats.gradedAssignments,
  }

  return {
    summary: JSON.stringify(progressSummaryJson),
    assignmentData: JSON.stringify(assignmentDataJson),
  }
}

export const filterStatsForTeacher = (
  stats: ReportStatsInput,
  teacherId: string,
  appUrl: string
) => {
  const gradedIds = new Set(
    stats.gradedAssignments.filter((i) => i.teacherId === teacherId).map((i) => i.id)
  )

  const completedLessons = stats.completedLessons
    .filter((i) => i.teacherId === teacherId)
    .map((i) => ({
      title: i.title,
      completedAt: i.completedAt,
      lateDays: i.lateDays,
      link: `${appUrl}/student/courses/${i.courseId}/lessons/${i.id}`,
    }))

  const submittedAssignments = stats.submittedAssignments
    .filter((i) => i.teacherId === teacherId && !gradedIds.has(i.id))
    .map((i) => ({
      title: i.title,
      link:
        i.courseId && i.lessonId
          ? `${appUrl}/student/courses/${i.courseId}/lessons/${i.lessonId}`
          : undefined,
    }))

  const gradedAssignments = stats.gradedAssignments
    .filter((i) => i.teacherId === teacherId)
    .map((i) => ({
      title: i.title,
      score: i.score || 0,
      maxScore: i.maxScore,
      link:
        i.courseId && i.lessonId
          ? `${appUrl}/student/courses/${i.courseId}/lessons/${i.lessonId}`
          : undefined,
    }))

  const hasData =
    completedLessons.length > 0 || submittedAssignments.length > 0 || gradedAssignments.length > 0

  return {
    hasData,
    stats: {
      completedLessons,
      submittedAssignments,
      gradedAssignments,
    },
  }
}
