import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const GetTeacherReportsSchema = z.object({
  date: z.date(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetTeacherReportsSchema),
  async ({ date }, ctx) => {
    const teacherId = ctx.session.userId

    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)

    const reports = await db.dailyReport.findMany({
      where: {
        date: { gte: startOfDay, lte: endOfDay },
        student: {
          enrollments: {
            some: { course: { teacherId } },
          },
        },
      },
      include: {
        student: { select: { id: true, name: true, email: true, image: true } },
      },
      orderBy: { createdAt: "desc" },
    })

    return reports
  }
)
