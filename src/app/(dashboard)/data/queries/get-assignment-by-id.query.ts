"use server"

import { resolver } from "@blitzjs/rpc"
import { z } from "zod"
import db from "db"

const GetAssignmentByIdSchema = z.object({
  id: z.string(),
})

export default resolver.pipe(
  resolver.zod(GetAssignmentByIdSchema),
  resolver.authorize(),
  async ({ id }, ctx) => {
    const userId = ctx.session.userId

    const assignment = await db.assignment.findFirst({
      where: {
        id,
        createdBy: userId,
      },
    })

    return assignment
  }
)
