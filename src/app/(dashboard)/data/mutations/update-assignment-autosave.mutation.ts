"use server"

import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const UpdateAssignmentAutosaveSchema = z.object({
  id: z.string().uuid(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  instructions: z.string().nullable().optional(),
  duration: z.number().nullable().optional(),
  maxScore: z.number().optional(),
  tags: z.array(z.string()).optional(),
  canSubmitLate: z.boolean().optional(),
  shouldRequireFileUpload: z.boolean().optional(),
  rubric: z.any().optional(),
})

export default resolver.pipe(
  resolver.zod(UpdateAssignmentAutosaveSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId
    const { id, ...updateData } = input

    const assignment = await db.assignment.findFirst({
      where: {
        id,
        createdBy: userId,
      },
    })

    if (!assignment) {
      throw new Error("Assignment not found or you don't have permission to edit it")
    }

    const updated = await db.assignment.update({
      where: { id },
      data: updateData,
    })

    return updated
  }
)
