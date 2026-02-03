"use server"

import getDailyStats from "@/app/(dashboard)/data/queries/schedule/get-daily-stats.query"
import { prepareReportSnapshots } from "@/lib/helpers/report.helper"
import { resolver } from "@blitzjs/rpc"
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

    // 1. Get Stats
    const { stats } = await getDailyStats({ date }, ctx)

    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)

    // 2. Count Schedules
    const scheduledCount = await db.attendance.count({
      where: {
        userId,
        classSession: { startTime: { gte: startOfDay, lte: endOfDay } },
      },
    })

    // 3. Prepare Snapshot
    const { progressSummaryJson, assignmentDataJson } = prepareReportSnapshots(
      stats,
      scheduledCount
    )
    const assignmentJson = assignmentDataJson ? JSON.parse(assignmentDataJson) : {}

    // 4. Save to DB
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
        progressSummary: progressSummaryJson,
        checklist: {},
        assignmentData: assignmentJson,
      },
      update: {
        note: note,
        progressSummary: progressSummaryJson,
        assignmentData: assignmentJson,
      },
    })

    try {
      if (process.env.EMAIL_ENABLED === "true") {
        const student = await db.user.findUnique({
          where: { id: userId },
          select: { name: true, email: true, image: true },
        })

        if (student) {
          const baseUrl = process.env.BLITZ_DEV_SERVER_ORIGIN || "http://localhost:3000"
          const reportLink = `${baseUrl}/teacher/reports`
          const formattedDate = startOfDay.toLocaleDateString("vi-VN")

          await reportMailer({
            to: student.email,
            teacherName: "Teacher",
            studentName: student.name || "Student",
            studentEmail: student.email,
            studentAvatar: student.image,
            date: formattedDate,
            reportLink: reportLink,
            stats: stats,
            note: note,
          }).send()
        }
      }
    } catch (error) {
      console.error("[Email Error] Failed to send report email:", error)
    }

    return report
  }
)
