"use server"

import { resolver } from "@blitzjs/rpc"
import { AssignmentType } from "@prisma/client"
import db from "db"
import { z } from "zod"

const GetAssignmentsSchema = z.object({
  type: z.nativeEnum(AssignmentType).optional(),
})

export default resolver.pipe(
  resolver.zod(GetAssignmentsSchema),
  resolver.authorize(),
  async ({ type }) => {
    const assignments = await db.assignment.findMany({
      where: type ? { assignmentType: type } : undefined,
      select: {
        id: true,
        title: true,
        duration: true,
        tags: true,
        assignmentType: true,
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
      return a.title.localeCompare(b.title)
    })
  }
)
