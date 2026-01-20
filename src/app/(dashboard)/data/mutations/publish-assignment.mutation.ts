"use server"

import { ASSIGNMENT_DEFAULTS, ASSIGNMENT_MESSAGES } from "@/lib/constants/assignment.constants"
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
      throw new Error(ASSIGNMENT_MESSAGES.ASSIGNMENT_NOT_FOUND)
    }

    if (assignment.assignmentStatus !== AssignmentStatus.DRAFT) {
      const isDefaultTitle =
        assignment.title === ASSIGNMENT_DEFAULTS.TITLE ||
        assignment.title?.startsWith(`${ASSIGNMENT_DEFAULTS.TITLE} `)

      if (!assignment.title || (!isDefaultTitle && assignment.title.trim() === "")) {
        throw new Error(ASSIGNMENT_MESSAGES.INVALID_TITLE)
      }

      if (!assignment.duration || assignment.duration <= 0) {
        throw new Error(ASSIGNMENT_MESSAGES.INVALID_DURATION)
      }

      if (assignment.AssignmentQuestion.length === 0) {
        throw new Error(ASSIGNMENT_MESSAGES.NO_QUESTIONS)
      }
    }

    const newStatus =
      assignment.assignmentStatus === AssignmentStatus.DRAFT
        ? AssignmentStatus.DRAFT
        : AssignmentStatus.PUBLISHED

    const updated = await db.assignment.update({
      where: { id: input.id },
      data: { assignmentStatus: newStatus },
    })

    return updated
  }
)
