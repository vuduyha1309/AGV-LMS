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

    // 2. Setup config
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
      const { hasData, stats: rawStats } = filterStatsForTeacher(stats, teacher.id, appUrl)

      const finalStats = {
        completedLessons: rawStats.completedLessons,

        submittedAssignments: rawStats.submittedAssignments.map((item) => ({
          title: item.title,
          link: item.link,
          status: "SUBMITTED" as const,
        })),

        gradedAssignments: rawStats.gradedAssignments.map((item) => ({
          title: item.title,
          score: item.score,
          maxScore: item.maxScore,
          link: item.link,
          status: "GRADED" as const,
        })),
      }

      if (hasData || note) {
        const reportLink = `${appUrl}/teacher/schedule?date=${dateQuery}&studentId=${studentId}`

        try {
          await reportMailer({
            to: teacher.email,
            teacherName: teacher.name || "Giáo viên",
            studentName: student.name || "Học viên",

            studentEmail: student.email,

            date: formattedDate,
            reportLink: reportLink,
            stats: finalStats,
            note: note,
          }).send()
        } catch (error) {
          console.error(`Gửi mail thất bại đến giáo viên: ${teacher.name}`, error)
        }
      }
    })

    await Promise.all(emailPromises)
  },
}
