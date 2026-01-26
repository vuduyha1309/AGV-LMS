/**
 * Mail configuration and client setup
 * Supports both development (Mailpit) and production (SMTP) environments
 */

import nodemailer from "nodemailer"
import path from "path"
import pug from "pug"

export interface MailConfig {
  host: string
  port: number
  secure: boolean
  auth?: {
    user: string
    pass: string
  }
  from: string
  fromName: string
  enabled: boolean
}

/**
 * Get mail configuration based on environment
 */
export function getMailConfig(): MailConfig {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  const config: MailConfig = {
    host: process.env.SMTP_HOST || "localhost",
    port: parseInt(process.env.SMTP_PORT || "1025"),
    secure: process.env.SMTP_SECURE === "true",
    from: process.env.EMAIL_FROM || "noreply@agvlms.com",
    fromName: process.env.EMAIL_FROM_NAME || "AGV LMS",
    enabled: process.env.EMAIL_ENABLED !== "false",
  }

  if (user && user.trim() !== "") {
    config.auth = {
      user: user,
      pass: pass || "",
    }
  }

  return config
}

/**
 * Create and configure nodemailer transporter
 */
export function createTransporter() {
  const config = getMailConfig()

  if (!config.enabled) {
    // console.log("Email is disabled")
    return null
  }

  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.auth,
    tls: {
      rejectUnauthorized: config.host !== "localhost",
    },
    connectionTimeout: 10000,
  })
}

/**
 * Send email with proper error handling
 */
export async function sendEmail(options: {
  to: string
  subject: string
  html?: string
  text?: string
}) {
  const config = getMailConfig()
  const transporter = createTransporter()

  if (!transporter) {
    // console.log("Email transporter not available, skipping email send")
    return
  }

  try {
    const result = await transporter.sendMail({
      from: `"${config.fromName}" <${config.from}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    })

    if (config.host === "localhost") {
      // console.log(`📨 [MAILPIT] Sent to ${options.to}. Check: http://localhost:8025`)
    } else {
      // console.log(`✅ [SMTP] Email sent to ${options.to}`)
    }
    return result
  } catch (error) {
    console.error("❌ Failed to send email:", error)
    throw error
  }
}

/**
 * Render email template using Pug
 */
export function renderEmailTemplate(templateName: string, data: Record<string, unknown>): string {
  try {
    const templatePath = path.join(process.cwd(), "integrations", `${templateName}.pug`)
    const html = pug.renderFile(templatePath, data)
    return html
  } catch (error) {
    console.error(`Failed to render email template ${templateName}:`, error)
    throw new Error(`Could not render email template: ${templateName}`)
  }
}

// export default {
//   getMailConfig,
//   createTransporter,
//   sendEmail,
//   renderEmailTemplate,
// }
