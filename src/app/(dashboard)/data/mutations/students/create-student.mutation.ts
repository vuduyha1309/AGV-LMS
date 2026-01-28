import { CreateStudentSchema } from "@/app/(dashboard)/data/schema/students.schemas"
import {
  CREATE_STUDENT_CONFIG,
  CREATE_STUDENT_MESSAGES,
  TOKEN_TYPES,
} from "@/lib/constants/student.constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction, UserRole, UserStatus } from "@prisma/client"
import crypto from "crypto"
import db from "db"
import { sendStudentInvite } from "mailers/send-student-invite.mailer"

const hashToken = (token: string) => crypto.createHash("sha256").update(token).digest("hex")

const generateToken = () => {
  return crypto.randomBytes(CREATE_STUDENT_CONFIG.TOKEN_BYTES).toString("hex")
}

export default resolver.pipe(
  resolver.zod(CreateStudentSchema),
  resolver.authorize([UserRole.TEACHER, UserRole.ADMIN]),
  async ({ email }, ctx) => {
    const emailLower = email.toLowerCase().trim()
    const teacherId = ctx.session.userId

    const existingUser = await db.user.findUnique({ where: { email: emailLower } })
    if (existingUser) throw new Error(CREATE_STUDENT_MESSAGES.EMAIL_EXISTED)

    const rawPassword = Math.random().toString(36).slice(-CREATE_STUDENT_CONFIG.PASSWORD_LENGTH)
    const hashedPassword = await SecurePassword.hash(rawPassword)

    const newUser = await db.user.create({
      data: {
        email: emailLower,
        name: emailLower.split("@")[0],
        hashedPassword,
        role: UserRole.STUDENT,
        status: UserStatus.PENDING,
        image: CREATE_STUDENT_CONFIG.DEFAULT_AVATAR(emailLower),
        creatorId: teacherId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        image: true,
        createdAt: true,
      },
    })

    const verifyToken = generateToken()
    const hashedToken = hashToken(verifyToken)

    await db.token.create({
      data: {
        userId: newUser.id,
        type: TOKEN_TYPES.VERIFY_EMAIL,
        hashedToken,
        expiresAt: new Date(Date.now() + CREATE_STUDENT_CONFIG.TOKEN_EXPIRATION_MS),
        sentTo: emailLower,
      },
    })

    const origin =
      process.env.APP_ORIGIN || process.env.BLITZ_DEV_SERVER_ORIGIN || "http://localhost:3000"
    const verifyLink = `${origin}/verify-email?token=${verifyToken}`

    await sendStudentInvite({
      to: emailLower,
      name: newUser.name || CREATE_STUDENT_CONFIG.FALLBACK_NAME,
      password: rawPassword,
      verifyLink,
    })

    await logActivity({
      actorId: teacherId,
      action: LogAction.CREATE,
      entityType: EntityType.USER,
      entityId: newUser.id,
      metadata: {
        email: emailLower,
        status: UserStatus.PENDING,
        description: CREATE_STUDENT_MESSAGES.INVITE_LOG_DESC,
      },
    })

    return newUser
  }
)
