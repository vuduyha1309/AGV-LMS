import { resolver } from "@blitzjs/rpc"
import { CourseStatus } from "@prisma/client"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const teacherId = ctx.session.userId

  return await db.course.findMany({
    where: { teacherId, status: CourseStatus.PUBLISHED },
    orderBy: { updatedAt: "desc" },
    take: 2,
    select: { id: true, title: true, status: true },
  })
})
