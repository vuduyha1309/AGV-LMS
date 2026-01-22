import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const CreateDailyReportSchema = z.object({
  date: z.date(),
  checklist: z.record(z.boolean()),
  attendanceRate: z.string(),
  assignmentData: z.any(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(CreateDailyReportSchema),
  async (input, ctx) => {
    const userId = ctx.session.userId
    const reportDate = new Date(input.date)
    reportDate.setHours(0, 0, 0, 0)

    return await db.dailyReport.upsert({
      where: {
        studentId_date: { studentId: userId, date: reportDate },
      },
      update: {
        checklist: input.checklist,
        attendanceRate: input.attendanceRate,
        assignmentData: input.assignmentData,
      },
      create: {
        studentId: userId,
        date: reportDate,
        checklist: input.checklist,
        attendanceRate: input.attendanceRate,
        assignmentData: input.assignmentData,
      },
    })
  }
)
