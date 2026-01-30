import { ActivityService } from "@/lib/hooks/services/activity.service"
import { resolver } from "@blitzjs/rpc"
import { z } from "zod"

const GetActivitiesSchema = z.object({
  skip: z.number().nonnegative(),
  take: z.number().positive(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetActivitiesSchema),
  async ({ skip, take }, ctx) => {
    const userId = ctx.session.userId
    return await ActivityService.getActivitiesByUser(userId, skip, take)
  }
)
