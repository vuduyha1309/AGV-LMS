import { hash256 } from "@blitzjs/auth"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { forgotPasswordMailer } from "mailers/forgotPasswordMailer"
import { z } from "zod"

const ForgotPassword = z.object({
  email: z.string().email(),
})

const RESET_PASSWORD_TOKEN_EXPIRATION_IN_HOURS = 4

export default resolver.pipe(resolver.zod(ForgotPassword), async ({ email }) => {
  const user = await db.user.findFirst({
    where: { email: email.toLowerCase().trim() },
  })

  if (!user) {
    await new Promise((resolve) => setTimeout(resolve, 750))

    return {
      success: false,
      error: "Email không chính xác hoặc chưa được đăng ký trong hệ thống.",
    }
  }

  const token = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
  const hashedToken = hash256(token)
  const expiresAt = new Date()
  expiresAt.setHours(expiresAt.getHours() + RESET_PASSWORD_TOKEN_EXPIRATION_IN_HOURS)

  await db.token.deleteMany({ where: { userId: user.id, type: "RESET_PASSWORD" } })

  await db.token.create({
    data: {
      user: { connect: { id: user.id } },
      type: "RESET_PASSWORD",
      expiresAt,
      hashedToken,
      sentTo: user.email,
    },
  })

  await forgotPasswordMailer({
    to: user.email,
    token,
  }).send()

  return { success: true }
})
