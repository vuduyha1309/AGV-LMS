"use server"

import { UpdateAssignmentSchema } from "@/app/(dashboard)/data/schema/update-assignment.schema"
import { QUESTION_TYPE } from "@/lib/constants"
import { ASSIGNMENT_DEFAULTS, ASSIGNMENT_MESSAGES } from "@/lib/constants/assignment.constants"
import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus, EntityType, LogAction } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.zod(UpdateAssignmentSchema),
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
      throw new Error(ASSIGNMENT_MESSAGES.INVALID_PERMISSIONS)
    }

    // Validate when status is PUBLISHED (both on initial publish and on edits)
    if (input.assignmentStatus === AssignmentStatus.PUBLISHED) {
      const isDefaultTitle =
        input.title === ASSIGNMENT_DEFAULTS.TITLE ||
        (input.title && input.title.startsWith(`${ASSIGNMENT_DEFAULTS.TITLE} `))

      if (!input.title || (!isDefaultTitle && input.title.trim() === "")) {
        throw new Error(ASSIGNMENT_MESSAGES.INVALID_TITLE)
      }

      if (!input.duration || input.duration <= 0) {
        throw new Error(ASSIGNMENT_MESSAGES.INVALID_DURATION)
      }

      if (!input.instructions || !input.instructions.trim()) {
        throw new Error(ASSIGNMENT_MESSAGES.INVALID_INSTRUCTIONS)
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

    const updateData: Partial<{
      title: string
      description: string
      duration: number
      instructions: string
      maxScore: number
      rubric: Array<{ id: string; title: string; description: string; points: number }>
      tags: string[]
      canSubmitLate: boolean
      shouldShuffleQuestions: boolean
      assignmentStatus: AssignmentStatus
    }> = {}
    if (input.title !== undefined) updateData.title = input.title
    if (input.description !== undefined) updateData.description = input.description
    if (input.duration !== undefined) updateData.duration = input.duration
    if (input.instructions !== undefined) updateData.instructions = input.instructions
    if (input.maxScore !== undefined) updateData.maxScore = input.maxScore
    if (input.rubric !== undefined) updateData.rubric = input.rubric
    if (input.tags !== undefined) updateData.tags = input.tags
    if (input.canSubmitLate !== undefined) updateData.canSubmitLate = input.canSubmitLate
    if (input.shouldShuffleQuestions !== undefined)
      updateData.shouldShuffleQuestions = input.shouldShuffleQuestions
    if (input.assignmentStatus !== undefined) updateData.assignmentStatus = input.assignmentStatus

    const updatedAssignment = await db.assignment.update({
      where: {
        id: input.id,
      },
      data: updateData,
    })
    await db.systemActivityLog.create({
      data: {
        actorId: userId,
        action: LogAction.UPDATE,
        entityType: EntityType.SYSTEM,
        entityId: updatedAssignment.id,
        metadata: {
          title: updatedAssignment.title,
          description: `Đã cập nhật bài tập: ${updatedAssignment.title}`,
        },
      },
    })

    return updatedAssignment
  }
)
