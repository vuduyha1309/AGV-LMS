"use server"

import { logActivity } from "@/lib/helpers/activity-log"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction } from "@prisma/client"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const userId = ctx.session.userId

  await logActivity({
    actorId: userId,
    action: LogAction.CREATE,
    entityType: EntityType.EXAM,
    metadata: {
      description: "Tạo bài tập mới",
    },
  }).catch((err) => {
    console.error(err)
  })

  return { success: true }
})
