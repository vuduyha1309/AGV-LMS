import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const CreateDailyReportSchema = z.object({
  date: z.date(),
  checklist: z.record(z.boolean()),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(CreateDailyReportSchema),
  async ({ date, checklist }, ctx) => {
    const userId = ctx.session.userId

    const reportDate = new Date(date)
    reportDate.setHours(0, 0, 0, 0)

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
    const scheduledCount = attendances.length
    const presentCount = attendances.filter((a) => a.status === "PRESENT").length

    const completedTodayCount = await db.userProgress.count({
      where: {
        studentId: userId,
        isCompleted: true,
        completedAt: { gte: startOfDay, lte: endOfDay },
      },
    })

    const submissions = await db.submission.findMany({
      where: {
        studentId: userId,
        submittedAt: { gte: startOfDay, lte: endOfDay },
      },
      include: { assignment: true },
    })

    const assignmentData = submissions.map((s) => ({
      title: s.assignment.title,
      score: s.score,
    }))

    return await db.dailyReport.upsert({
      where: {
        studentId_date: { studentId: userId, date: reportDate },
      },
      update: {
        checklist: checklist,
        attendanceRate: `${presentCount}/${scheduledCount}`,
        progressSummary: `${completedTodayCount}/${scheduledCount}`,
        assignmentData: assignmentData,
      },
      create: {
        studentId: userId,
        date: reportDate,
        checklist: checklist,
        attendanceRate: `${presentCount}/${scheduledCount}`,
        progressSummary: `${completedTodayCount}/${scheduledCount}`,
        assignmentData: assignmentData,
      },
    })
  }
)
