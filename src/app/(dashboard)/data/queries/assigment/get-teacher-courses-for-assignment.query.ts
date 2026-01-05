"use server"

import { resolver } from "@blitzjs/rpc"
import { CourseStatus } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.authorize(),

  async (_, ctx) => {
    const userId = ctx.session.userId

    const courses = await db.course.findMany({
      where: {
        teacherId: userId,
        status: CourseStatus.PUBLISHED,
      },
      select: {
        id: true,
        title: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return courses
  }
)
