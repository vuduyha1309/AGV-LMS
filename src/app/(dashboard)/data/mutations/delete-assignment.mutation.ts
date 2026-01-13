"use server"

import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

export default resolver.pipe(
  resolver.zod(z.object({ id: z.string() })),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId

    // Check if assignment exists and belongs to this user
    const assignment = await db.assignment.findFirst({
      where: {
        id: input.id,
        createBy: userId,
      },
    })

    if (!assignment) {
      throw new Error("Bài tập không tồn tại")
    }

    // Delete the assignment
    await db.assignment.delete({
      where: { id: input.id },
    })

    return { success: true }
  }
)
