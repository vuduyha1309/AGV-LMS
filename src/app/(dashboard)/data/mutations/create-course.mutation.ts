"use server"
import { CreateCourseSchema } from "@/app/(dashboard)/data/schema/create-course.schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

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
