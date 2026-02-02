import { filterStatsForTeacher } from "@/lib/helpers/report.helper"
import { ReportStatsInput } from "@/lib/types/report.types"
import { User } from "@prisma/client"
import db from "db"
import { reportMailer } from "mailers/report.mailer"

interface SendNotificationProps {
  studentId: string
  date: Date
  note?: string
  stats: ReportStatsInput
}

export const ReportNotificationService = {
  async sendTeacherNotifications({ studentId, date, note, stats }: SendNotificationProps) {
    const [student, enrollments] = await Promise.all([
      db.user.findFirst({ where: { id: studentId } }),
      db.enrollment.findMany({
        where: { studentId: studentId },
        include: {
          course: { include: { teacher: true } },
        },
      }),
    ])

    if (!student) return

    const appUrl =
      process.env.BLITZ_PUBLIC_APP_URL ||
      process.env.BLITZ_DEV_SERVER_ORIGIN ||
      "http://localhost:3000"
    const formattedDate = date.toLocaleDateString("vi-VN")
    const dateQuery = date.toISOString().split("T")[0]

    const uniqueTeachers = new Map<string, User>()

    for (const enrollment of enrollments) {
      const teacher = enrollment.course.teacher
      if (teacher && teacher.email && !uniqueTeachers.has(teacher.id)) {
        uniqueTeachers.set(teacher.id, teacher)
      }
    }

    const emailPromises = Array.from(uniqueTeachers.values()).map(async (teacher) => {
      const { hasData, stats: teacherStats } = filterStatsForTeacher(stats, teacher.id, appUrl)

      if (hasData || note) {
        const reportLink = `${appUrl}/teacher/schedule?date=${dateQuery}&studentId=${studentId}`

        try {
          await reportMailer({
            to: teacher.email,
            teacherName: teacher.name || "Giáo viên",
            studentName: student.name || "Học viên",
            date: formattedDate,
            reportLink: reportLink,
            stats: teacherStats,
            note: note,
          }).send()
        } catch (error) {
          throw new Error(`Gửi mail thất bại đến giáo viên: ${teacher.name}`)
        }
      }
    })

    await Promise.all(emailPromises)
  },
}
