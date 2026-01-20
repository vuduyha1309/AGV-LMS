import { getMailConfig, sendEmail } from "integrations/mail"
import path from "path"
import pug from "pug"

interface ActivationMailerProps {
  to: string
  token: string
  studentName?: string
}

export function activationMailer({ to, token, studentName }: ActivationMailerProps) {
  const origin = process.env.APP_ORIGIN || process.env.BLITZ_DEV_SERVER_ORIGIN

  const activationUrl = `${origin}/verify-email?token=${token}`

  const config = getMailConfig()

  return {
    async send() {
      const templatePath = path.join(process.cwd(), "integrations/activation-email.pug")

      const html = pug.renderFile(templatePath, {
        studentName: studentName || "Bạn",
        activationUrl,
        appName: config.fromName,
      })

      await sendEmail({
        to,
        subject: `Kích hoạt tài khoản - ${config.fromName}`,
        html,
      })
    },
  }
}
