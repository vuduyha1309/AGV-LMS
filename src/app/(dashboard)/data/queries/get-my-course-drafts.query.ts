"use server"

import { resolver } from "@blitzjs/rpc"
import { CourseStatus } from "@prisma/client"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const teacherId = ctx.session.userId

  if (!teacherId) {
    throw new Error("Unauthorized")
  }

  const drafts = await db.course.findMany({
    where: {
      teacherId,
      status: CourseStatus.DRAFT,
      draftMetadata: { not: null },
    },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      updatedAt: true,
      draftMetadata: true,
    },
  })

  return drafts
})
