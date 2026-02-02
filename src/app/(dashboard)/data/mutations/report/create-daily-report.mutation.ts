import getDailyStats from "@/app/(dashboard)/data/queries/schedule/get-daily-stats.query"
import { prepareReportSnapshots } from "@/lib/helpers/report.helper"
import { ReportNotificationService } from "@/lib/hooks/services/report-notification.service"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const CreateDailyReportSchema = z.object({
  date: z.date(),
  note: z.string().optional(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(CreateDailyReportSchema),
  async ({ date, note }, ctx) => {
    const userId = ctx.session.userId

    const { stats } = await getDailyStats({ date }, ctx)

    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)

    const scheduledCount = await db.attendance.count({
      where: {
        userId,
        classSession: { startTime: { gte: startOfDay, lte: endOfDay } },
      },
    })

    const { summary, assignmentData } = prepareReportSnapshots(stats, scheduledCount)

    const assignmentJson = assignmentData ? JSON.parse(assignmentData) : {}

    const report = await db.dailyReport.upsert({
      where: {
        studentId_date: {
          studentId: userId,
          date: startOfDay,
        },
      },
      create: {
        studentId: userId,
        date: startOfDay,
        note: note,
        progressSummary: summary,
        checklist: {},
        assignmentData: assignmentJson,
      },
      update: {
        note: note,
        progressSummary: summary,
        assignmentData: assignmentJson,
      },
    })

    await ReportNotificationService.sendTeacherNotifications({
      studentId: userId,
      date,
      note,
      stats,
    })

    return report
  }
)
