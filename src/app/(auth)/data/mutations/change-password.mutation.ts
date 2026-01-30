import { ChangePassword } from "@/app/(auth)/data/schema/validations"
import { AUTH_MESSAGES } from "@/lib/constants/auth.constants"
import { Password } from "@/lib/utils/password"
import { resolver } from "@blitzjs/rpc"
import { AuthenticationError, NotFoundError } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(ChangePassword),
  resolver.authorize(),
  async ({ currentPassword, newPassword }, ctx) => {
    const user = await db.user.findFirst({ where: { id: ctx.session.userId } })
    if (!user || !user.hashedPassword) throw new NotFoundError()

    const isValid = await Password.verify(user.hashedPassword, currentPassword)
    if (!isValid) {
      throw new AuthenticationError(AUTH_MESSAGES.INVALID_CREDENTIALS)
    }

    const hashedPassword = await Password.hash(newPassword.trim())
    await db.user.update({
      where: { id: user.id },
      data: { hashedPassword },
    })

    return true
  }
)
