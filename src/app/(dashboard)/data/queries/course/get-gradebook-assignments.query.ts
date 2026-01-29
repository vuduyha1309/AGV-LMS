"use server"

import { GetGradebookAssignmentsSchema } from "@/app/(dashboard)/data/schema"
import { GradingService } from "@/lib/hooks/services/grading.service"
import { resolver } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"

export default resolver.pipe(
  resolver.zod(GetGradebookAssignmentsSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ courseId, search }) => {
    const assignments = await GradingService.getGradebookAssignments({
      courseId,
      search,
    })
    return assignments
  }
)
