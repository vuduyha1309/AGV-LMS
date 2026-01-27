import { logActivity } from "@/lib/helpers/activity-log"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"

import { AUTH_CONFIG, AUTH_MESSAGES, ROLE_LABELS } from "@/lib/constants/auth.constants"

import { EntityType, LogAction, UserRole, UserStatus } from "@prisma/client"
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
    await new Promise((resolve) => setTimeout(resolve, AUTH_CONFIG.DELAY_MS))
    throw new AuthenticationError(AUTH_MESSAGES.INVALID_CREDENTIALS)
  }

  if (user.status === UserStatus.PENDING) {
    throw new AuthenticationError(AUTH_MESSAGES.ACCOUNT_PENDING)
  }

  if (user.status === UserStatus.BLOCKED) {
    throw new AuthenticationError(AUTH_MESSAGES.ACCOUNT_BLOCKED)
  }

  const passwordResult = await SecurePassword.verify(user.hashedPassword, password)

  if (passwordResult === SecurePassword.VALID) {
    return user
  }

  await new Promise((resolve) => setTimeout(resolve, AUTH_CONFIG.DELAY_MS))
  throw new AuthenticationError(AUTH_MESSAGES.INVALID_CREDENTIALS)
}

export default resolver.pipe(resolver.zod(Login), async ({ email, password, role }, ctx) => {
  const user = await authenticateUser(email, password)

  if (user.role !== UserRole.ADMIN && user.role !== role) {
    const requiredRoleLabel = ROLE_LABELS[user.role] || user.role
    throw new AuthenticationError(AUTH_MESSAGES.WRONG_ROLE(user.role, requiredRoleLabel))
  }

  await ctx.session.$create({
    userId: user.id,
    role: user.role,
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

  const userSafe = { ...user }

  delete (userSafe as Partial<typeof userSafe>).hashedPassword

  return userSafe
})
