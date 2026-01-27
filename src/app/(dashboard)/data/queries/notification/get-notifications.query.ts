import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const GetNotificationsSchema = z.object({
  skip: z.number().optional().default(0),
  take: z.number().optional().default(10),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetNotificationsSchema),
  async ({ skip, take }, ctx) => {
    const userId = ctx.session.userId

    const [notifications, totalCount] = await db.$transaction([
      db.notification.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        skip,
        take,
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
      }),
      db.notification.count({ where: { userId } }),
    ])

    const hasMore = skip + take < totalCount

    return {
      notifications,
      totalCount,
      hasMore,
    }
  }
)
