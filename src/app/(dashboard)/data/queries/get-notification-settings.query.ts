import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const userId = ctx.session.userId

  // Get or create notification settings
  let settings = await db.notificationSetting.findUnique({
    where: { userId },
  })

  // If not exists, create with defaults
  if (!settings) {
    settings = await db.notificationSetting.create({
      data: {
        userId,
        courseUpdates: true,
        discussionReplies: true,
        assignmentDeadlines: true,
        newEnrollments: true,
      },
    })
  }

  return settings
})
