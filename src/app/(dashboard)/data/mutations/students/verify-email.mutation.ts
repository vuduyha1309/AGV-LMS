import { resolver } from "@blitzjs/rpc"
import { UserStatus } from "@prisma/client"
import crypto from "crypto"
import db from "db"
import { z } from "zod"

const VerifyEmailSchema = z.object({
  token: z.string(),
})

const hashToken = (token: string) => crypto.createHash("sha256").update(token).digest("hex")

export default resolver.pipe(resolver.zod(VerifyEmailSchema), async ({ token }) => {
  const hashedToken = hashToken(token)

  const tokenRecord = await db.token.findFirst({
    where: {
      hashedToken,
      type: "VERIFY_EMAIL",
      expiresAt: { gt: new Date() },
    },
    include: { user: true },
  })

  if (!tokenRecord) {
    throw new Error("Token không hợp lệ hoặc đã hết hạn.")
  }

  await db.user.update({
    where: { id: tokenRecord.userId },
    data: { status: UserStatus.ACTIVE },
  })

  await db.token.delete({
    where: { id: tokenRecord.id },
  })

  return { success: true, email: tokenRecord.user.email }
})
