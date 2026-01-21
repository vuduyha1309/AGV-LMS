"use server"

import { resolver } from "@blitzjs/rpc"
// import { AssignmentType } from "@prisma/client"
import db, { AssignmentStatus } from "db"

export default resolver.pipe(resolver.authorize(), async (input, ctx) => {
  const userId = ctx.session.userId

  const assignments = await db.assignment.findMany({
    where: {
      createdBy: userId,
      assignmentStatus: AssignmentStatus.PUBLISHED,
    },
    select: {
      id: true,
      title: true,
      duration: true,
      tags: true,
      assignmentStatus: true,
    },
    orderBy: {
      title: "asc",
    },
  })

  // Sort by first tag alphabetically, then by title
  return assignments.sort((a, b) => {
    const tagA = a.tags[0]?.toLowerCase() ?? ""
    const tagB = b.tags[0]?.toLowerCase() ?? ""
    if (tagA !== tagB) return tagA.localeCompare(tagB)
    return (a.title ?? "").localeCompare(b.title ?? "")
  })
})
