"use server"

import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import db from "db"
import { z } from "zod"

const GetAssignmentSchema = z.object({
  id: z.string().uuid(),
})

export default resolver.pipe(
  resolver.zod(GetAssignmentSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId

    const assignment = await db.assignment.findFirst({
      where: {
        id: input.id,
        createdBy: userId,
        assignmentStatus: {
          not: AssignmentStatus.INITIAL,
        },
      },
      include: {
        AssignmentQuestion: true,
      },
    })

    if (!assignment) {
      throw new Error("Assignment not found")
    }

    return assignment
  }
)
