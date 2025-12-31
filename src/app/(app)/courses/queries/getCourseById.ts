import { resolver } from "@blitzjs/rpc"
import { NotFoundError, Ctx } from "blitz"
import db from "db"
import { z } from "zod"

const GetCourseByIdInput = z.object({
  id: z.string(),
})

export default resolver.pipe(resolver.zod(GetCourseByIdInput), async (input, _ctx: Ctx) => {
  const course = await db.course.findUnique({
    where: { id: input.id },
    select: {
      id: true,
      title: true,
      description: true,
      teacher: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      modules: {
        select: {
          id: true,
          title: true,
          position: true,
          lessons: {
            select: {
              id: true,
              title: true,
              description: true,
              type: true,
              content: true,
              duration: true,
              position: true,
            },
            orderBy: {
              position: "asc",
            },
          },
        },
        orderBy: {
          position: "asc",
        },
      },
      enrollments: {
        select: {
          id: true,
          studentId: true,
        },
      },
    },
  })

  if (!course) {
    throw new NotFoundError("Course not found")
  }

  return course
})
