import {
  CREATE_STUDENT_CONFIG,
  STUDENT_MESSAGES,
  TOKEN_TYPES,
} from "@/lib/constants/student.constants"
import { hash256 } from "@blitzjs/auth"
import { resolver } from "@blitzjs/rpc"
import { UserStatus } from "@prisma/client"
import db from "db"
import { activationMailer } from "mailers/activation.mailer"
import { z } from "zod"

const ResendVerification = z.object({
  studentId: z.string(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(ResendVerification),
  async ({ studentId }) => {
    const student = await db.user.findFirst({
      where: { id: studentId },
    })

    if (!student) throw new Error(STUDENT_MESSAGES.NOT_FOUND)

    if (student.status !== UserStatus.PENDING) {
      throw new Error(STUDENT_MESSAGES.ALREADY_ACTIVE)
    }

    const token = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
    const hashedToken = hash256(token)

    const expiresAt = new Date(Date.now() + CREATE_STUDENT_CONFIG.TOKEN_EXPIRATION_MS)

    await db.token.deleteMany({
      where: { userId: student.id, type: TOKEN_TYPES.VERIFY_EMAIL },
    })

    await db.token.create({
      data: {
        user: { connect: { id: student.id } },
        type: TOKEN_TYPES.VERIFY_EMAIL,
        expiresAt,
        hashedToken,
        sentTo: student.email,
      },
    })

    await activationMailer({
      to: student.email,
      token,
      studentName: student.name || STUDENT_MESSAGES.FALLBACK_NAME,
    }).send()

    return true
  }
)
