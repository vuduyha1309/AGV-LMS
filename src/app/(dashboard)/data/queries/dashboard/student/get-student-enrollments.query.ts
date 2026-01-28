import { flattenEnrollmentLessons } from "@/lib/helpers/dashboard.helper"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const studentId = ctx.session.userId

  const enrollmentsRaw = await db.enrollment.findMany({
    where: { studentId },
    include: {
      course: {
        select: {
          id: true,
          title: true,
          imageUrl: true,
          modules: {
            orderBy: { position: "asc" },
            where: { isPublished: true },
            select: {
              id: true,
              title: true,
              lessons: {
                where: { isPublished: true },
                orderBy: { position: "asc" },
                select: {
                  id: true,
                  title: true,
                  duration: true,
                  type: true,
                  position: true,
                },
              },
            },
          },
        },
      },
    },
  })

  return enrollmentsRaw.map(flattenEnrollmentLessons)
})
