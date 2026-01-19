import { hash256 } from "@blitzjs/auth"
import { resolver } from "@blitzjs/rpc"
// 👇 1. Import Constants
import {
  AUTH_CONFIG,
  FORGOT_PASSWORD_CONFIG,
  FORGOT_PASSWORD_MESSAGES,
} from "@/lib/constants/auth.constants"
import db from "db"
import { forgotPasswordMailer } from "mailers/forgotPasswordMailer"
import { z } from "zod"

const ForgotPassword = z.object({
  email: z.string().email(),
})

export default resolver.pipe(resolver.zod(ForgotPassword), async ({ email }) => {
  const user = await db.user.findFirst({
    where: { email: email.toLowerCase().trim() },
  })

  if (!user) {
    await new Promise((resolve) => setTimeout(resolve, AUTH_CONFIG.DELAY_MS))

    return {
      success: false,
      error: FORGOT_PASSWORD_MESSAGES.EMAIL_NOT_FOUND,
    }
  }

  const token = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
  const hashedToken = hash256(token)

  const expiresAt = new Date()
  expiresAt.setHours(expiresAt.getHours() + FORGOT_PASSWORD_CONFIG.TOKEN_EXPIRATION_HOURS)

  await db.token.deleteMany({
    where: { userId: user.id, type: FORGOT_PASSWORD_CONFIG.TOKEN_TYPE },
  })

  await db.token.create({
    data: {
      user: { connect: { id: user.id } },
      type: FORGOT_PASSWORD_CONFIG.TOKEN_TYPE,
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
