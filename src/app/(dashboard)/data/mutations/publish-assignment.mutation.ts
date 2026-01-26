"use server"

import { QUESTION_TYPE } from "@/lib/constants"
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

    // Validate only when publishing from DRAFT status
    if (assignment.assignmentStatus === AssignmentStatus.DRAFT) {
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

      for (const question of assignment.AssignmentQuestion) {
        if (!question.question || !question.question.trim()) {
          throw new Error(`${ASSIGNMENT_MESSAGES.EMPTY_QUESTION} (Câu ${question.order || 1})`)
        }

        if (!question.answer) {
          throw new Error(`${ASSIGNMENT_MESSAGES.EMPTY_ANSWER} (Câu ${question.order || 1})`)
        }

        if (question.content && typeof question.content === "object") {
          const content = question.content as Record<string, unknown>
          if (content.type === QUESTION_TYPE.SINGLE_CHOICE) {
            const options = Array.isArray(content.options) ? content.options : []
            if (options.length < 2) {
              throw new Error(
                `${ASSIGNMENT_MESSAGES.INSUFFICIENT_OPTIONS} (Câu ${question.order || 1})`
              )
            }

            const emptyOptions = options.filter(
              (opt: unknown) => typeof opt !== "string" || !opt.trim()
            )
            if (emptyOptions.length > 0) {
              throw new Error(`${ASSIGNMENT_MESSAGES.EMPTY_OPTIONS} (Câu ${question.order || 1})`)
            }
          }
        }
      }
    }

    const newStatus = AssignmentStatus.PUBLISHED

    const updated = await db.assignment.update({
      where: { id: input.id },
      data: { assignmentStatus: newStatus },
    })

    return updated
  }
)
