import { ARRAY_LENGTH } from "@/lib/constants"
import db, { LessonType, SubmissionStatus } from "db"

interface GradebookOptions {
  courseId: string
  search?: string
}

export const GradingService = {
  async getCourseGradebook(options: GradebookOptions) {
    const { courseId, search } = options

    // Get total students and lessons with assignments
    const [totalStudents, lessons] = await Promise.all([
      db.enrollment.count({ where: { courseId } }),

      db.lesson.findMany({
        where: {
          module: { courseId },
          assignmentId: { not: null },
          type: { in: [LessonType.QUIZ, LessonType.ASSIGNMENT] },
          ...(search && {
            OR: [
              { title: { contains: search, mode: "insensitive" } },
              { assignment: { title: { contains: search, mode: "insensitive" } } },
            ],
          }),
        },
        select: {
          id: true,
          title: true,
          assignment: {
            select: { id: true, title: true, maxScore: true },
          },
        },
        orderBy: { position: "asc" },
      }),
    ])

    // GroupBy lessonId and status
    const rawStats = await db.submission.groupBy({
      by: ["lessonId", "status"],
      where: {
        lessonId: { in: lessons.map((l) => l.id) },
      },
      _avg: { score: true },
      _count: { _all: true },
      _min: { score: true },
      _max: { score: true },
    })

    let totalGlobalSubmissions = 0
    let totalGlobalPending = 0
    let globalPercentageSum = 0
    let globalPercentageCount = 0

    const assignments = lessons.map((lesson) => {
      const lessonStats = rawStats.filter((s) => s.lessonId === lesson.id)
      const completedStat = lessonStats.find((s) => s.status === SubmissionStatus.GRADED)
      const pendingStat = lessonStats.find((s) => s.status === SubmissionStatus.PENDING)

      const submittedCount = completedStat?._count._all ?? ARRAY_LENGTH.EMPTY
      const pendingCount = pendingStat?._count._all ?? ARRAY_LENGTH.EMPTY
      const avgScore = completedStat?._avg.score ?? ARRAY_LENGTH.EMPTY
      const maxScoreOfAssignment = lesson.assignment?.maxScore || ARRAY_LENGTH.COMPLETED

      // Update Global Accumulators
      totalGlobalSubmissions += submittedCount + pendingCount
      totalGlobalPending += pendingCount

      if (completedStat) {
        const percentage = (avgScore / maxScoreOfAssignment) * 100
        globalPercentageSum += percentage
        globalPercentageCount++
      }

      return {
        id: lesson.id,
        title: lesson.assignment?.title || lesson.title,
        maxScore: maxScoreOfAssignment,
        stats: {
          avgScore: avgScore,
          submissionCount: submittedCount,
          pendingCount: pendingCount,
          minScore: completedStat?._min.score ?? ARRAY_LENGTH.EMPTY,
          maxScore: completedStat?._max.score ?? ARRAY_LENGTH.EMPTY,
          submissionRate:
            totalStudents > ARRAY_LENGTH.HAS_ITEMS
              ? Math.round(((submittedCount + pendingCount) / totalStudents) * 100)
              : ARRAY_LENGTH.EMPTY,
        },
      }
    })

    const globalStats = {
      totalAssignments: assignments.length,
      totalSubmissions: totalGlobalSubmissions,
      pendingReview: totalGlobalPending,
      avgScore:
        globalPercentageCount > ARRAY_LENGTH.HAS_ITEMS
          ? globalPercentageSum / globalPercentageCount
          : ARRAY_LENGTH.EMPTY,
    }

    return {
      assignments,
      stats: globalStats,
      totalStudents,
    }
  },
}
