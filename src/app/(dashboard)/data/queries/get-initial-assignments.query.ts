"use server"

import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import db from "db"
import { z } from "zod"

const GetInitialAssignmentsSchema = z.object({
  createdBy: z.string(),
})

export default resolver.pipe(
  resolver.zod(GetInitialAssignmentsSchema),
  resolver.authorize(),

  async (input) => {
    const assignments = await db.assignment.findMany({
      where: {
        createdBy: input.createdBy,
        assignmentStatus: AssignmentStatus.INITIAL,
      },
      orderBy: { createdAt: "desc" },
    })

    return assignments
  }
)
