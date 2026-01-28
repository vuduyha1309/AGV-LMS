import { ARRAY_LENGTH } from "@/lib/constants"
import db, { AssignmentStatus, LessonType, SubmissionStatus } from "db"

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
          type: LessonType.ASSIGNMENT,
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
          duration: true,
          assignment: {
            select: { id: true, title: true, maxScore: true, assignmentStatus: true },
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
      const pendingStat = lessonStats.find((s) => s.status === SubmissionStatus.SUBMITTED)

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
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        assignmentId: lesson.assignment?.id || "",
        assignmentTitle: lesson.assignment?.title || "",
        assignmentStatus: lesson.assignment?.assignmentStatus || AssignmentStatus.PUBLISHED,
        duration: lesson.duration,
        maxScore: lesson.assignment?.maxScore || ARRAY_LENGTH.EMPTY,
        submittedCount: submittedCount + pendingCount,
        totalStudents: totalStudents,
        avgScore: avgScore,
        pendingCount: pendingCount,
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
