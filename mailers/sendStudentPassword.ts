import { getMailConfig } from "integrations/mail"
import nodemailer from "nodemailer"
import path from "path"
import pug from "pug"

interface SendPasswordProps {
  to: string
  name: string
  newPass: string
}

export async function sendStudentNewPassword({ to, name, newPass }: SendPasswordProps) {
  const config = getMailConfig()

  if (!config.enabled) {
    // console.log(`⚠️ [MAIL DISABLED] To: ${to} | Pass: ${newPass}`)
    return
  }

  // 1. Khởi tạo transporter từ config có sẵn
  const transporter = nodemailer.createTransport(config)

  // 2. Render nội dung HTML từ file .pug
  const templatePath = path.join(process.cwd(), "integrations/teacher-resetpassword.pug")
  const htmlContent = pug.renderFile(templatePath, {
    name: name,
    password: newPass,
  })

  // 3. Gửi mail
  await transporter.sendMail({
    from: `"${config.fromName}" <${config.from}>`,
    to: to,
    subject: "Cấp lại mật khẩu tài khoản - AGV Academy",
    html: htmlContent,
  })

  // console.log(`✅ [MAIL SENT] To: ${to}`)
}
