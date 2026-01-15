import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const userId = ctx.session.userId

  const notifications = await db.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      type: true,
      title: true,
      message: true,
      isRead: true,
      linkUrl: true,
      createdAt: true,
      sender: {
        select: {
          name: true,
          image: true,
        },
      },
      course: {
        select: {
          title: true,
        },
      },
    },
  })

  return notifications
})
