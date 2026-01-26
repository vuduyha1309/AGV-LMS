import { getMailConfig, renderEmailTemplate, sendEmail } from "integrations/mail"

type ResetPasswordMailer = {
  to: string
  token: string
}

export function forgotPasswordMailer({ to, token }: ResetPasswordMailer) {
  // In production, set APP_ORIGIN to your production server origin
  const origin = process.env.APP_ORIGIN || process.env.BLITZ_DEV_SERVER_ORIGIN
  const resetUrl = `${origin}/reset-password?token=${token}`

  const config = getMailConfig()

  // Render email template từ file Pug thay vì inline HTML
  const html = renderEmailTemplate("reset-password", {
    resetUrl,
    appName: config.fromName,
    supportEmail: config.from,
  })

  const msg = {
    from: `"${config.fromName}" <${config.from}>`,
    to,
    subject: "Your Password Reset Instructions",
    html,
  }

  return {
    async send() {
      try {
        // console.log(`🚀 Attempting to send password reset email to ${to}...`)
        // console.log(`📧 Email config:`, {
        //   from: msg.from,
        //   to: msg.to,
        //   subject: msg.subject,
        //   htmlLength: msg.html?.length,
        // })

        await sendEmail({
          to: msg.to,
          subject: msg.subject,
          html: msg.html,
        })
        // console.log(`✅ Password reset email sent successfully to ${to}`)
      } catch (error) {
        console.error("❌ Failed to send password reset email:", error)
        throw error
      }
    },
  }
}
