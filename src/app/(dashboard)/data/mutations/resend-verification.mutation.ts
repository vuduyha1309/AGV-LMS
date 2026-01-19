import { hash256 } from "@blitzjs/auth"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { forgotPasswordMailer } from "mailers/forgotPasswordMailer"
import { z } from "zod"

const ResendVerification = z.object({
  studentId: z.string(),
})

const TOKEN_EXPIRATION_IN_HOURS = 24

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(ResendVerification),
  async ({ studentId }) => {
    const student = await db.user.findFirst({
      where: { id: studentId },
    })

    if (!student) throw new Error("Không tìm thấy sinh viên")

    if (student.status !== "PENDING") {
      throw new Error("Sinh viên này đã kích hoạt rồi.")
    }

    const token = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
    const hashedToken = hash256(token)
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + TOKEN_EXPIRATION_IN_HOURS)

    await db.token.deleteMany({
      where: { userId: student.id, type: "RESET_PASSWORD" },
    })

    await db.token.create({
      data: {
        user: { connect: { id: student.id } },
        type: "RESET_PASSWORD",
        expiresAt,
        hashedToken,
        sentTo: student.email,
      },
    })

    await forgotPasswordMailer({
      to: student.email,
      token,
    }).send()

    return true
  }
)
