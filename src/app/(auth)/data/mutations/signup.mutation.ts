import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { Signup } from "../schema"

export default resolver.pipe(resolver.zod(Signup), async ({ email, password }, ctx) => {
  const hashedPassword = await SecurePassword.hash(password)
  const user = await db.user.create({
    data: { email, hashedPassword },
  })

  await ctx.session.$create({
    userId: user.id,
    role: "user",
  })

  return { userId: ctx.session.userId, ...user, email }
})
