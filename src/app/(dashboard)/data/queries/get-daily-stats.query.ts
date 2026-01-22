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
    })
    const totalSessions = attendances.length
    const presentSessions = attendances.filter((a) => a.status === "PRESENT").length

    const submissions = await db.submission.findMany({
      where: {
        studentId: userId,
        OR: [
          { submittedAt: { gte: startOfDay, lte: endOfDay } },
          { gradedAt: { gte: startOfDay, lte: endOfDay } },
        ],
      },
      include: { assignment: true },
    })

    const assignmentData = submissions.map((sub) => ({
      title: sub.assignment.title || "Bài tập",
      score: sub.score,
      maxScore: sub.assignment.maxScore,
    }))

    const existingReport = await db.dailyReport.findFirst({
      where: {
        studentId: userId,
        date: { gte: startOfDay, lte: endOfDay },
      },
    })

    return {
      attendanceRate: `${presentSessions}/${totalSessions}`,
      presentPercent: totalSessions > 0 ? (presentSessions / totalSessions) * 100 : 0,
      progressSummary: "Đang cập nhật",
      assignmentData,
      existingReport,
    }
  }
)
