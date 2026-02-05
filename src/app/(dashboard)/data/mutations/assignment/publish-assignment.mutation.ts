"use server"

import { DEFAULT_VALUES, QUESTION_TYPE } from "@/lib/constants"
import { ASSIGNMENT_DEFAULTS, ASSIGNMENT_MESSAGES } from "@/lib/constants/assignment.constants"
import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import db from "db"
import { z } from "zod"

const PublishAssignmentSchema = z.object({
  id: z.string().uuid(),
  isPublishing: z.boolean().optional().default(true),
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

    // Only validate if user is publishing (not just saving)
    if (input.isPublishing) {
      const isDefaultTitle =
        assignment.title === ASSIGNMENT_DEFAULTS.TITLE ||
        assignment.title?.startsWith(`${ASSIGNMENT_DEFAULTS.TITLE} `)

      if (!assignment.title || (!isDefaultTitle && assignment.title.trim() === "")) {
        return { error: ASSIGNMENT_MESSAGES.INVALID_TITLE, success: false }
      }

      if (!assignment.instructions || !assignment.instructions.trim()) {
        return { error: ASSIGNMENT_MESSAGES.INVALID_INSTRUCTIONS, success: false }
      }

      if (!assignment.description || !assignment.description.trim()) {
        return { error: ASSIGNMENT_MESSAGES.INVALID_DESCRIPTION, success: false }
      }

      if (!assignment.rubric) {
        return { error: ASSIGNMENT_MESSAGES.INVALID_RUBRIC, success: false }
      }

      if (!assignment.duration || assignment.duration <= 0) {
        return { error: ASSIGNMENT_MESSAGES.INVALID_DURATION, success: false }
      }

      if (
        !assignment.maxScore ||
        assignment.maxScore < DEFAULT_VALUES.MIN_ASSIGNMENT_SCORE ||
        assignment.maxScore > DEFAULT_VALUES.MAX_ASSIGNMENT_SCORE
      ) {
        return { error: ASSIGNMENT_MESSAGES.INVALID_MAX_SCORE, success: false }
      }

      if (assignment.AssignmentQuestion.length === 0) {
        return { error: ASSIGNMENT_MESSAGES.NO_QUESTIONS, success: false }
      }

      for (const question of assignment.AssignmentQuestion) {
        if (!question.question || !question.question.trim()) {
          return {
            error: `${ASSIGNMENT_MESSAGES.EMPTY_QUESTION} (Câu ${question.order || 1})`,
            success: false,
          }
        }

        if (!question.answer) {
          return {
            error: `${ASSIGNMENT_MESSAGES.EMPTY_ANSWER} (Câu ${question.order || 1})`,
            success: false,
          }
        }

        if (question.content && typeof question.content === "object") {
          const content = question.content as Record<string, unknown>
          if (content.type === QUESTION_TYPE.SINGLE_CHOICE) {
            const options = Array.isArray(content.options) ? content.options : []
            if (options.length < 2) {
              return {
                error: `${ASSIGNMENT_MESSAGES.INSUFFICIENT_OPTIONS} (Câu ${question.order || 1})`,
                success: false,
              }
            }

            const emptyOptions = options.filter(
              (opt: unknown) => typeof opt !== "string" || !opt.trim()
            )
            if (emptyOptions.length > 0) {
              return {
                error: `${ASSIGNMENT_MESSAGES.EMPTY_OPTIONS} (Câu ${question.order || 1})`,
                success: false,
              }
            }
          }
        }
      }
    }

    const newStatus = input.isPublishing ? AssignmentStatus.PUBLISHED : AssignmentStatus.DRAFT

    const updated = await db.assignment.update({
      where: { id: input.id },
      data: { assignmentStatus: newStatus },
    })

    return { success: true, data: updated }
  }
)
