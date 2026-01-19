import { logActivity } from "@/lib/helpers/activity-log"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"

import { EntityType, LogAction, UserRole } from "@prisma/client"
import { AuthenticationError } from "blitz"
import db from "db"
import { z } from "zod"

const Login = z.object({
  email: z.string().email(),
  password: z.string(),
  role: z.nativeEnum(UserRole),
})

export const authenticateUser = async (email: string, password: string) => {
  const user = await db.user.findFirst({
    where: { email: email.toLowerCase().trim() },
  })

  if (!user || !user.hashedPassword) {
    await new Promise((resolve) => setTimeout(resolve, 750))
    throw new AuthenticationError("Email hoặc mật khẩu không chính xác")
  }

  if (user.status === "PENDING") {
    throw new AuthenticationError(
      "Tài khoản chưa được kích hoạt. Vui lòng kiểm tra email để kích hoạt."
    )
  }

  if (user.status === "BLOCKED") {
    throw new AuthenticationError("Tài khoản này đã bị khóa.")
  }

  const passwordResult = await SecurePassword.verify(user.hashedPassword, password)

  if (passwordResult === SecurePassword.VALID) {
    return user
  }
  await new Promise((resolve) => setTimeout(resolve, 750))
  throw new AuthenticationError("Email hoặc mật khẩu không chính xác")
}

export default resolver.pipe(resolver.zod(Login), async ({ email, password, role }, ctx) => {
  const user = await authenticateUser(email, password)

  if (user.role !== UserRole.ADMIN && user.role !== role) {
    throw new AuthenticationError(
      `Tài khoản này có vai trò là ${user.role}, vui lòng chọn đúng thẻ ${
        user.role === "TEACHER" ? "Giảng viên" : "Sinh viên"
      } để đăng nhập.`
    )
  }
  await ctx.session.$create({
    userId: user.id,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    role: user.role as any,
  })

  await logActivity({
    actorId: user.id,
    action: LogAction.LOGIN,
    entityType: EntityType.USER,
    entityId: user.id,
    metadata: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  })

  return user
})
