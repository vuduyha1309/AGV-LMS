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
  auth: {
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
  // Development configuration using Mailpit
  return {
    host: process.env.SMTP_HOST || "localhost",
    port: parseInt(process.env.SMTP_PORT || "1025"),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER || "",
      pass: process.env.SMTP_PASS || "",
    },
    from: process.env.EMAIL_FROM || "noreply@agvlms.com",
    fromName: process.env.EMAIL_FROM_NAME || "AGV LMS",
    enabled: process.env.EMAIL_ENABLED !== "false",
  }
}

/**
 * Create and configure nodemailer transporter
 */
export function createTransporter() {
  const config = getMailConfig()

  if (!config.enabled) {
    console.log("Email is disabled")
    return null
  }

  // Cấu hình cho Mailpit (localhost, không secure, không auth)
  if (config.host === "localhost" && config.port === 1025) {
    return nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: false, // Mailpit không dùng TLS
      ignoreTLS: true, // Bỏ qua TLS hoàn toàn cho Mailpit
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    })
  }

  // Cấu hình cho production SMTP
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.auth.user ? config.auth : undefined,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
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
    console.log("Email transporter not available, skipping email send")
    return
  }

  const mailOptions = {
    from: `"${config.fromName}" <${config.from}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
    text: options.text,
  }

  try {
    const result = await transporter.sendMail(mailOptions)
    console.log(`Email sent successfully to ${options.to}`)
    return result
  } catch (error) {
    console.error("Failed to send email:", error)
    throw error
  }
}

/**
 * Render email template using Pug
 */
export function renderEmailTemplate(templateName: string, data: Record<string, unknown>): string {
  try {
    const templatePath = path.join(process.cwd(), "mailers", "templates", `${templateName}.pug`)
    const html = pug.renderFile(templatePath, data)
    return html
  } catch (error) {
    console.error(`Failed to render email template ${templateName}:`, error)
    throw new Error(`Could not render email template: ${templateName}`)
  }
}

export default {
  getMailConfig,
  createTransporter,
  sendEmail,
  renderEmailTemplate,
}
