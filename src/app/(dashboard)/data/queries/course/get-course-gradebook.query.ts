import { GetCourseGradebookSchema } from "@/app/(dashboard)/data/schema"
import { GradingService } from "@/app/hooks/services/grading.service"
import { resolver } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"

export default resolver.pipe(
  resolver.zod(GetCourseGradebookSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ courseId, search }) => {
    const gradebookData = await GradingService.getCourseGradebook({
      courseId,
      search,
    })
    return {
      gradebookData,
    }
  }
)
