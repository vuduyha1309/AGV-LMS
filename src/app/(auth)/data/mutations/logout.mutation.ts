import { logActivity } from "@/lib/helpers/activity-log"
import { Ctx } from "blitz"
import { EntityType, LogAction } from "db"

export default async function logout(_: unknown, ctx: Ctx) {
  await logActivity({
    actorId: ctx.session.userId,
    action: LogAction.LOGOUT,
    entityType: EntityType.USER,
    entityId: ctx.session.userId,
    metadata: {
      id: ctx.session.userId,
      role: ctx.session.role,
    },
  })

  return await ctx.session.$revoke()
}
