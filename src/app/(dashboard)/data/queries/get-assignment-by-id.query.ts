"use server"

import { resolver } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"
import db from "db"
import { z } from "zod"
const GetAssignmentByIdSchema = z.object({
  id: z.string(),
})

export default resolver.pipe(
  resolver.zod(GetAssignmentByIdSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ id }, ctx) => {
    const userId = ctx.session.userId

    const assignment = await db.assignment.findFirst({
      where: {
        id,
        createdBy: userId,
      },
      include: {
        AssignmentQuestion: {
          orderBy: {
            order: "asc",
          },
        },
        attachments: true,
      },
    })

    return assignment
  }
)
