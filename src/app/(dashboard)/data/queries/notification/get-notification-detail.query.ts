import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const GetNotificationDetailInput = z.object({
  id: z.string(),
})

export default resolver.pipe(
  resolver.zod(GetNotificationDetailInput),
  resolver.authorize(),
  async ({ id }, ctx) => {
    const userId = ctx.session.userId

    const notification = await db.notification.findFirst({
      where: {
        id,
        userId,
      },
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
        submission: {
          select: {
            id: true,
            lesson: {
              select: {
                title: true,
              },
            },
          },
        },
      },
    })

    // Mark as read when viewing detail
    if (notification && !notification.isRead) {
      await db.notification.update({
        where: { id },
        data: { isRead: true },
      })
    }

    return notification
  }
)
