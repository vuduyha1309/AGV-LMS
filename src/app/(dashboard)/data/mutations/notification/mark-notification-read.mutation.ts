import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const MarkNotificationReadInput = z.object({
  id: z.string(),
})

export default resolver.pipe(
  resolver.zod(MarkNotificationReadInput),
  resolver.authorize(),
  async ({ id }, ctx) => {
    const userId = ctx.session.userId

    await db.notification.updateMany({
      where: {
        id,
        userId,
      },
      data: {
        isRead: true,
      },
    })

    return { success: true }
  }
)
