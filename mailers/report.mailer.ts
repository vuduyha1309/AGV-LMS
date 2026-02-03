import nodemailer from "nodemailer"
import path from "path"
import pug from "pug"

const authConfig =
  process.env.SMTP_USER && process.env.SMTP_PASS
    ? {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      }
    : undefined

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "localhost",
  port: parseInt(process.env.SMTP_PORT || "1025"),
  secure: false,
  auth: authConfig,
})

// Cập nhật Interface: Thêm field link (optional)
interface ReportStats {
  completedLessons: Array<{
    title: string
    completedAt?: string
    lateDays?: number
    link?: string
  }>
  submittedAssignments: Array<{
    title: string
    link?: string
  }>
  gradedAssignments: Array<{
    title: string
    score: number
    maxScore: number
    link?: string
  }>
}

interface ReportMailerProps {
  to: string
  teacherName: string
  studentName: string
  date: string
  reportLink: string
  stats: ReportStats
  note?: string
}

export function reportMailer({
  to,
  teacherName,
  studentName,
  date,
  reportLink,
  stats,
  note,
}: ReportMailerProps) {
  return {
    async send() {
      try {
        const templatePath = path.join(process.cwd(), "integrations", "daily-report.pug")

        const htmlContent = pug.renderFile(templatePath, {
          teacherName,
          studentName,
          date,
          reportLink,
          stats,
          note,
        })

        const info = await transporter.sendMail({
          from: `"${process.env.EMAIL_FROM_NAME || "AGV LMS"}" <${
            process.env.EMAIL_FROM || "noreply@agv.edu.vn"
          }>`,
          to,
          subject: `[AGV] Báo cáo học tập ngày ${date} - ${studentName}`,
          html: htmlContent,
        })

        return info
      } catch (error) {
        console.error("Error sending report email:", error)
        throw error
      }
    },
  }
}
