import { getMailConfig } from "integrations/mail"
import nodemailer from "nodemailer"
import path from "path"
import pug from "pug"

interface SendInviteProps {
  to: string
  name: string
  password: string
  verifyLink: string
}

export async function sendStudentInvite({ to, name, password, verifyLink }: SendInviteProps) {
  const config = getMailConfig()

  if (!config.enabled) {
    // console.log(`[MAIL DISABLED] Invite To: ${to} | Pass: ${password} | Link: ${verifyLink}`)
    return
  }

  const transporter = nodemailer.createTransport(config)
  const templatePath = path.join(process.cwd(), "integrations/student-invite.pug")

  const htmlContent = pug.renderFile(templatePath, {
    name,
    email: to,
    password,
    verifyLink,
  })

  await transporter.sendMail({
    from: `"${config.fromName}" <${config.from}>`,
    to: to,
    subject: "Thông tin tài khoản và Kích hoạt - AGV Academy",
    html: htmlContent,
  })

  // console.log(` [INVITE SENT] To: ${to}`)
}
