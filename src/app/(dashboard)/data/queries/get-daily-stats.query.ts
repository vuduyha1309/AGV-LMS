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

    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)

    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)

    const attendances = await db.attendance.findMany({
      where: {
        userId,
        classSession: { startTime: { gte: startOfDay, lte: endOfDay } },
      },
      include: { classSession: true },
    })

    const scheduledLessonsCount = attendances.length
    const presentSessions = attendances.filter((a) => a.status === "PRESENT").length

    const completedTodayCount = await db.userProgress.count({
      where: {
        studentId: userId,
        isCompleted: true,
        completedAt: { gte: startOfDay, lte: endOfDay },
      },
    })

    const progressSummary = `${completedTodayCount}/${scheduledLessonsCount}`

    const submissions = await db.submission.findMany({
      where: {
        studentId: userId,

        submittedAt: { gte: startOfDay, lte: endOfDay },
      },
      include: { assignment: true },
    })

    const existingReport = await db.dailyReport.findFirst({
      where: {
        studentId: userId,
        date: { gte: startOfDay, lte: endOfDay },
      },
    })

    return {
      attendanceRate: `${presentSessions}/${scheduledLessonsCount}`,
      presentPercent:
        scheduledLessonsCount > 0 ? (presentSessions / scheduledLessonsCount) * 100 : 0,
      progressSummary,
      assignmentData: submissions.map((s) => ({
        title: s.assignment.title,
        score: s.score,
        maxScore: s.assignment.maxScore,
      })),
      existingReport,
    }
  }
)
