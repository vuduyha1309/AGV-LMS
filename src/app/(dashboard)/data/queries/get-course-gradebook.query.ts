import { GetCourseGradebookSchema } from "@/app/(dashboard)/data/schema"
import { GradingService } from "@/app/hooks/services/grading.service"
import { resolver } from "@blitzjs/rpc"

export default resolver.pipe(
  resolver.zod(GetCourseGradebookSchema),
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
