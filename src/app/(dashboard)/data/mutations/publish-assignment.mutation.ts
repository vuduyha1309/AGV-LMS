"use server"

import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import db from "db"
import { z } from "zod"

const PublishAssignmentSchema = z.object({
  id: z.string().uuid(),
})

export default resolver.pipe(
  resolver.zod(PublishAssignmentSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId

    const assignment = await db.assignment.findFirst({
      where: {
        id: input.id,
        createdBy: userId,
      },
      include: {
        AssignmentQuestion: true,
      },
    })

    if (!assignment) {
      throw new Error("Assignment not found or you don't have permission")
    }

    if (assignment.assignmentStatus !== AssignmentStatus.INITIAL) {
      if (!assignment.title || assignment.title.trim() === "") {
        throw new Error("Assignment title is required")
      }

      if (!assignment.duration || assignment.duration <= 0) {
        throw new Error("Assignment duration must be greater than 0")
      }

      if (assignment.AssignmentQuestion.length === 0) {
        throw new Error("Assignment must have at least one question")
      }
    }

    // Determine new status: INITIAL → DRAFT, DRAFT → PUBLISHED
    const newStatus =
      assignment.assignmentStatus === AssignmentStatus.INITIAL
        ? AssignmentStatus.DRAFT
        : AssignmentStatus.PUBLISHED

    const updated = await db.assignment.update({
      where: { id: input.id },
      data: { assignmentStatus: newStatus },
    })

    return updated
  }
)
