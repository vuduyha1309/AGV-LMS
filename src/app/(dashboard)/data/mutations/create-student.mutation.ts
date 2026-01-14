import { resolver } from "@blitzjs/rpc"
import db from "db"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { CreateStudentSchema } from "@/students/students.schemas"

import { UserRole, LogAction, EntityType } from "@prisma/client"

const DEFAULT_PASSWORD_PREFIX = "Agv"

export default resolver.pipe(
  resolver.zod(CreateStudentSchema),
  resolver.authorize([UserRole.TEACHER, UserRole.ADMIN]),
  async ({ email }, ctx) => {
    const emailLower = email.toLowerCase().trim()
    const teacherId = ctx.session.userId

    const existingUser = await db.user.findUnique({
      where: { email: emailLower },
    })

    if (existingUser) {
      throw new Error("Email này đã được sử dụng bởi tài khoản khác.")
    }

    const tempPassword = DEFAULT_PASSWORD_PREFIX + Math.random().toString(36).slice(-8)
    const hashedPassword = await SecurePassword.hash(tempPassword)

    const newUser = await db.user.create({
      data: {
        email: emailLower,
        name: emailLower.split("@")[0],
        hashedPassword,
        role: UserRole.STUDENT,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${emailLower}`,
      },
    })

    // 👇 2. THÊM ĐOẠN NÀY ĐỂ GHI LOG
    await db.systemActivityLog.create({
      data: {
        actorId: teacherId,
        action: LogAction.CREATE,
        entityType: EntityType.USER,
        entityId: newUser.id,
        metadata: {
          targetEmail: emailLower,
          description: `Đã thêm sinh viên mới: ${emailLower}`,
        },
      },
    })

    return newUser
  }
)
