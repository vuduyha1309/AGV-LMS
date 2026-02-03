import {
  formatGradedAssignment,
  formatSubmittedAssignment,
  getDailyDateRange,
  getSafeChecklist,
  processCompletedLessons,
} from "@/lib/helpers/daily-stats.helper"
import { AssignmentStat } from "@/lib/types/report.types"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const GetDailyStatsSchema = z.object({
  date: z.date(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetDailyStatsSchema),
  async ({ date }, ctx) => {
    const userId = ctx.session.userId
    const { startOfDay, endOfDay } = getDailyDateRange(date)

    const [scheduledSessions, submittedAssignments, gradedAssignments, existingReport] =
      await Promise.all([
        db.attendance.findMany({
          where: {
            userId,
            classSession: { startTime: { gte: startOfDay, lte: endOfDay } },
          },
          include: {
            classSession: {
              include: {
                course: { select: { id: true, teacherId: true } },
              },
            },
          },
        }),
        db.submission.findMany({
          where: { studentId: userId, submittedAt: { gte: startOfDay, lte: endOfDay } },
          include: {
            assignment: {
              include: { lessons: { include: { module: { include: { course: true } } } } },
            },
          },
        }),
        db.submission.findMany({
          where: {
            studentId: userId,
            status: "GRADED",
            gradedAt: { gte: startOfDay, lte: endOfDay },
          },
          include: {
            assignment: {
              include: { lessons: { include: { module: { include: { course: true } } } } },
            },
          },
        }),
        db.dailyReport.findFirst({
          where: { studentId: userId, date: { gte: startOfDay, lte: endOfDay } },
        }),
      ])

    const completedLessonsData = await processCompletedLessons(
      userId,
      { start: startOfDay, end: endOfDay },
      scheduledSessions
    )

    const submittedData = submittedAssignments.map(formatSubmittedAssignment) as AssignmentStat[]
    const gradedData = gradedAssignments.map(formatGradedAssignment) as AssignmentStat[]

    const gradedIds = new Set(gradedData.map((g) => g.id))
    const filteredSubmittedData = submittedData.filter((s) => !gradedIds.has(s.id))

    const checklist = getSafeChecklist(existingReport?.checklist)

    return {
      stats: {
        scheduledCount: scheduledSessions.length,
        completedLessons: completedLessonsData,
        submittedAssignments: filteredSubmittedData,
        gradedAssignments: gradedData,
      },
      summary: existingReport?.note || "",
      checklist: checklist,
    }
  }
)
