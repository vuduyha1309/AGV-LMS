"use server"

import { UpdateAssignmentSchema } from "@/app/(dashboard)/data/schema/update-assignment.schema"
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
    })

    if (!assignment) {
      throw new Error("Bạn không có quyền chỉnh sửa bài tập này")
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
      shouldRequireFileUpload: boolean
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
    if (input.shouldRequireFileUpload !== undefined)
      updateData.shouldRequireFileUpload = input.shouldRequireFileUpload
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
