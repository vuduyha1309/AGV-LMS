"use server"
import { ChangePasswordSchema } from "@/app/(dashboard)/data/schema/settings.schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { Password } from "@/lib/utils/password"
import { resolver } from "@blitzjs/rpc"
import { AuthorizationError } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(ChangePasswordSchema),
  resolver.authorize(),
  async (input, ctx) => {
    const userId = ctx.session.userId

    // Get current user with hashed password
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { hashedPassword: true },
    })
    if (!user || !user.hashedPassword) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }

    // Verify current password
    let finalHash = user.hashedPassword
    // Simple check for potential base64 wrapped hashes from previous system if any
    if (!finalHash.startsWith("$")) {
      try {
        const decoded = Buffer.from(finalHash, "base64").toString("utf-8")
        const cleanHash = decoded.replace(/\0/g, "")

        if (cleanHash.startsWith("$")) {
          finalHash = cleanHash
        }
      } catch (e) {
        console.error("Lỗi decode hash:", e)
      }
    }

    let isValid = false
    try {
      isValid = await Password.verify(finalHash, input.currentPassword.trim())
    } catch (error) {
      console.error("Crash khi verify:", error)
      return { success: false, error: "WRONG_PASSWORD" }
    }

    if (!isValid) {
      return { success: false, error: "WRONG_PASSWORD" }
    }

    // Hash new password
    const hashedPassword = await Password.hash(input.newPassword.trim())

    // Update password
    await db.user.update({
      where: { id: userId },
      data: { hashedPassword },
    })

    return { success: true, error: null }
  }
)
