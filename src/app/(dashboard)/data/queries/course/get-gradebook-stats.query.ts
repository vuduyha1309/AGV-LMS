"use server"

import { GetGradebookStatsSchema } from "@/app/(dashboard)/data/schema"
import { GradingService } from "@/lib/hooks/services/grading.service"
import { resolver } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"

export default resolver.pipe(
  resolver.zod(GetGradebookStatsSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ courseId }) => {
    const stats = await GradingService.getGradebookStats(courseId)
    return stats
  }
)
