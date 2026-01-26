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

interface ReportStats {
  completedLessons: Array<{ title: string; completedAt?: string; lateDays?: number }>
  submittedAssignments: Array<{ title: string }>
  gradedAssignments: Array<{ title: string; score: number; maxScore: number }>
}

interface ReportMailerProps {
  to: string
  teacherName: string
  studentName: string
  date: string
  reportLink: string
  stats: ReportStats
}

export function reportMailer({
  to,
  teacherName,
  studentName,
  date,
  reportLink,
  stats,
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
        })

        const info = await transporter.sendMail({
          from: `"AGV LMS" <${process.env.EMAIL_FROM || "noreply@agvlms.com"}>`,
          to: to,
          subject: `[AGV LMS] Báo cáo ngày ${date} - SV: ${studentName}`,
          html: htmlContent,
        })
        return info
      } catch (error) {
        console.error("Error sending email:", error)
        throw error
      }
    },
  }
}
