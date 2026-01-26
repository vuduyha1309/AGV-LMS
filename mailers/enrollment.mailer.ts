import { ENROLLMENT_EMAIL } from "@/lib/constants/notification.constants"
import { getMailConfig, renderEmailTemplate, sendEmail } from "integrations/mail"

interface EnrollmentMailerProps {
  to: string
  studentName: string
  teacherName: string
  courseName: string
  courseDescription: string | null
  courseId: string
}

export function enrollmentMailer({
  to,
  studentName,
  teacherName,
  courseName,
  courseDescription,
  courseId,
}: EnrollmentMailerProps) {
  const origin = process.env.APP_ORIGIN || process.env.BLITZ_DEV_SERVER_ORIGIN
  const courseUrl = `${origin}/student/courses/${courseId}`

  const config = getMailConfig()

  // Render email template từ file Pug
  const html = renderEmailTemplate("enrollment-notification", {
    title: ENROLLMENT_EMAIL.TITLE,
    greeting: ENROLLMENT_EMAIL.GREETING(studentName),
    message: ENROLLMENT_EMAIL.BODY(teacherName, courseName),
    courseName,
    courseDescription,
    courseUrl,
    ctaText: ENROLLMENT_EMAIL.CTA_TEXT,
    footer: ENROLLMENT_EMAIL.FOOTER,
    appName: config.fromName,
    ignoreNote: ENROLLMENT_EMAIL.IGNORE_NOTE,
  })

  return {
    async send() {
      try {
        // console.log(`🚀 Sending enrollment email to ${to}...`)

        await sendEmail({
          to,
          subject: ENROLLMENT_EMAIL.SUBJECT,
          html,
        })

        // console.log(`✅ Enrollment email sent successfully to ${to}`)
      } catch (error) {
        console.error("❌ Failed to send enrollment email:", error)
      }
    },
  }
}
