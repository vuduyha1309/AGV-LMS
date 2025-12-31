import { resolver } from "@blitzjs/rpc"
import db from "db"
import { CreateCourseSchema } from "src/app/(dashboard)/validations"

export default resolver.pipe(
  resolver.zod(CreateCourseSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId

    const course = await db.course.create({
      data: {
        ...input,
        teacherId: userId,
      },
    })
    return course
  }
)
