import { REPORT_EMAIL_CONFIG } from "@/lib/config/report-email.config"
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

interface MailerLessonStat {
  id?: string
  title: string
  completedAt?: string
  lateDays?: number
  earlyDays?: number
  link?: string
  courseId?: string
  teacherId?: string
  isScheduledToday?: boolean
}

interface MailerAssignmentStat {
  id?: string
  title: string
  link?: string
  status: string
  score?: number | null
  maxScore?: number
  courseId?: string
  teacherId?: string
  submittedAt?: string
  gradedAt?: string
}

interface ReportStats {
  scheduledCount?: number
  completedLessons: MailerLessonStat[]
  submittedAssignments: MailerAssignmentStat[]
  gradedAssignments: MailerAssignmentStat[]
}

interface ReportMailerProps {
  to: string
  teacherName: string
  studentName: string
  studentEmail: string
  studentAvatar?: string | null
  date: string
  reportLink: string
  stats: ReportStats
  note?: string
}

export function reportMailer({
  to,
  teacherName,
  studentName,
  studentEmail,
  studentAvatar,
  date,
  reportLink,
  stats,
  note,
}: ReportMailerProps) {
  return {
    async send() {
      try {
        const templatePath = path.join(process.cwd(), "integrations", "daily-report.pug")

        const rawCcList = REPORT_EMAIL_CONFIG.DEFAULT_RECIPIENTS || []
        const uniqueCcList = Array.from(new Set(rawCcList)).filter(
          (email) => email.trim().toLowerCase() !== to.trim().toLowerCase()
        )

        const sentTime = new Date().toLocaleString("vi-VN", {
          hour: "2-digit",
          minute: "2-digit",
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })

        const recipientsDisplay = [to, ...uniqueCcList].join("; ")

        const htmlContent = pug.renderFile(templatePath, {
          teacherName,
          studentName,
          studentEmail,
          studentAvatar:
            studentAvatar ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(
              studentName
            )}&background=random&color=fff`,
          sentTime,
          recipients: recipientsDisplay,
          date,
          reportLink,
          stats,
          note,
        })

        const info = await transporter.sendMail({
          from: `"${studentName} (via AGV)" <${process.env.EMAIL_FROM || "noreply@agv.edu.vn"}>`,
          to: to,
          cc: uniqueCcList,
          subject: `[${studentName}] - DAILY STATUS REPORT – ${date}`,
          html: htmlContent,
        })

        return info
      } catch (error) {
        console.error("[ReportMailer] Error sending email:", error)
        throw error
      }
    },
  }
}
