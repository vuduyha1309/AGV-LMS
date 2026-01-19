import { CreateStudentSchema } from "@/students/students.schemas"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction, UserRole, UserStatus } from "@prisma/client"
import crypto from "crypto"
import db from "db"
import { sendStudentInvite } from "mailers/sendStudentInvite"

const hashToken = (token: string) => crypto.createHash("sha256").update(token).digest("hex")

const generateToken = () => {
  return crypto.randomBytes(32).toString("hex")
}

export default resolver.pipe(
  resolver.zod(CreateStudentSchema),
  resolver.authorize([UserRole.TEACHER, UserRole.ADMIN]),
  async ({ email }, ctx) => {
    const emailLower = email.toLowerCase().trim()
    const teacherId = ctx.session.userId

    const existingUser = await db.user.findUnique({ where: { email: emailLower } })
    if (existingUser) throw new Error("Email này đã tồn tại trong hệ thống.")

    const rawPassword = Math.random().toString(36).slice(-8)
    const hashedPassword = await SecurePassword.hash(rawPassword)

    const newUser = await db.user.create({
      data: {
        email: emailLower,
        name: emailLower.split("@")[0],
        hashedPassword,
        role: UserRole.STUDENT,
        status: UserStatus.PENDING,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${emailLower}`,
        creatorId: teacherId,
      },
    })

    const verifyToken = generateToken()
    const hashedToken = hashToken(verifyToken)

    await db.token.create({
      data: {
        userId: newUser.id,
        type: "VERIFY_EMAIL",
        hashedToken,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h
        sentTo: emailLower,
      },
    })

    const appUrl = process.env.APP_URL || "http://localhost:3000"
    const verifyLink = `${appUrl}/verify-email?token=${verifyToken}`

    await sendStudentInvite({
      to: emailLower,
      name: newUser.name || "Sinh viên",
      password: rawPassword,
      verifyLink,
    })

    //  Log
    await db.systemActivityLog.create({
      data: {
        actorId: teacherId,
        action: LogAction.CREATE,
        entityType: EntityType.USER,
        entityId: newUser.id,
        metadata: {
          email: emailLower,
          status: "PENDING",
          description: "Mời sinh viên mới (kèm mật khẩu)",
        },
      },
    })

    return newUser
  }
)
