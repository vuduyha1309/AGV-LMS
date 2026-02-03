import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const userId = ctx.session.userId

  const count = await db.notification.count({
    where: {
      userId,
      isRead: false,
    },
  })

  return count
})
