import { REPORT_EMAIL_CONFIG } from "@/lib/config/report-email.config"
import nodemailer from "nodemailer"
import path from "path"
import pug from "pug"

// --- CONFIG ---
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

// --- INTERFACES ---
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

// --- HELPER: FORMAT DATA FOR ENGLISH TEMPLATE ---
const formatStatsForTemplate = (stats: ReportStats) => {
  return {
    // 1. Learning Progress Logic
    completedLessons: (stats.completedLessons || []).map((lesson) => {
      const isLate = (lesson.lateDays || 0) > 0
      return {
        title: lesson.title,
        // Logic hiển thị tiếng Anh
        statusText: isLate ? `Late (${lesson.lateDays} days)` : "Completed",
        statusClass: isLate ? "status-late" : "status-ontime",
      }
    }),

    // 2. Submitted Assignments Logic
    submittedAssignments: (stats.submittedAssignments || []).map((asm) => {
      const isLate = asm.status === "LATE"
      return {
        title: asm.title,
        statusText: isLate ? "Late" : "On time",
        statusClass: isLate ? "status-late" : "status-ontime",
      }
    }),

    // 3. Graded Assignments Logic
    gradedAssignments: (stats.gradedAssignments || []).map((asm) => ({
      title: asm.title,
      scoreDisplay: `${asm.score ?? 0}/${asm.maxScore ?? 10}`,
    })),
  }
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

        // --- BƯỚC 1: Format dữ liệu sang format hiển thị (Tiếng Anh) ---
        const formattedStats = formatStatsForTemplate(stats)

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

        // --- BƯỚC 2: Render Template ---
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
          stats: formattedStats, // Truyền dữ liệu đã format vào
          note,
        })

        // --- BƯỚC 3: Gửi Mail ---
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
