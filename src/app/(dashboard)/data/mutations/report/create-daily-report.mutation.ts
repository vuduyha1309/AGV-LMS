import getDailyStats from "@/app/(dashboard)/data/queries/schedule/get-daily-stats.query"
import { AssignmentStat, LessonProgressStat } from "@/lib/types/report.types"
import { resolver } from "@blitzjs/rpc"

import { Prisma } from "@prisma/client"
import db from "db"
import { reportMailer } from "mailers/report.mailer"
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

    const scheduledSessions = await db.attendance.findMany({
      where: {
        userId,
        classSession: { startTime: { gte: startOfDay, lte: endOfDay } },
      },
      include: {
        classSession: { include: { course: true } },
      },
    })

    const progressSummaryJson = JSON.stringify({
      items: stats.completedLessons,
      scheduled: stats.scheduledCount,
    })

    const assignmentDataObject = {
      submitted: stats.submittedAssignments,
      graded: stats.gradedAssignments,
    }

    const report = await db.dailyReport.upsert({
      where: { studentId_date: { studentId: userId, date: startOfDay } },
      update: {
        progressSummary: progressSummaryJson,
        assignmentData: assignmentDataObject as unknown as Prisma.InputJsonValue,
        attendanceRate: `${stats.completedLessons.length}/${stats.scheduledCount}`,
        note: note || "",
        checklist: {},
      },
      create: {
        studentId: userId,
        date: startOfDay,
        progressSummary: progressSummaryJson,
        assignmentData: assignmentDataObject as unknown as Prisma.InputJsonValue,
        attendanceRate: `${stats.completedLessons.length}/${stats.scheduledCount}`,
        note: note || "",
        checklist: {},
      },
    })

    const teacherIdSet = new Set([
      ...scheduledSessions.map((s) => s.classSession?.course.teacherId),
      ...stats.completedLessons.map((i) => i.teacherId),
      ...stats.submittedAssignments.map((i) => i.teacherId),
      ...stats.gradedAssignments.map((i) => i.teacherId),
    ])

    const student = await db.user.findUnique({ where: { id: userId } })
    const uniqueTeacherIds = Array.from(teacherIdSet)

    for (const teacherId of uniqueTeacherIds) {
      if (!teacherId) continue

      const teacher = await db.user.findUnique({ where: { id: teacherId } })

      if (teacher && teacher.email) {
        const teacherSpecificStats = {
          completedLessons: stats.completedLessons
            .filter((i: LessonProgressStat) => i.teacherId === teacherId)
            .map((i) => ({
              title: i.title,
              completedAt: i.completedAt,
              lateDays: i.lateDays,
            })),

          submittedAssignments: stats.submittedAssignments
            .filter((i: AssignmentStat) => i.teacherId === teacherId)
            .map((i) => ({ title: i.title })),

          gradedAssignments: stats.gradedAssignments
            .filter((i: AssignmentStat) => i.teacherId === teacherId)
            .map((i) => ({ title: i.title, score: i.score || 0, maxScore: i.maxScore })),
        }

        const appUrl =
          process.env.BLITZ_PUBLIC_APP_URL ||
          process.env.BLITZ_DEV_SERVER_ORIGIN ||
          "http://localhost:3000"

        const reportLink = `${appUrl}/teacher/schedule?date=${
          date.toISOString().split("T")[0]
        }&studentId=${userId}`

        try {
          await reportMailer({
            to: teacher.email,
            teacherName: teacher.name || "Giáo viên",
            studentName: student?.name || "Học viên",
            date: date.toLocaleDateString("vi-VN"),
            reportLink: reportLink,
            stats: teacherSpecificStats,
            note: note || "",
          }).send()
        } catch (error) {}
      }
    }

    return report
  }
)
