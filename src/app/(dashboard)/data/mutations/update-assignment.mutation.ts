"use server"

import { UpdateAssignmentSchema } from "@/app/(dashboard)/data/schema/update-assignment.schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { LogAction, EntityType } from "@prisma/client"

export default resolver.pipe(
  resolver.zod(UpdateAssignmentSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId

    const assignment = await db.assignment.findFirst({
      where: {
        id: input.id,
        course: {
          teacherId: userId,
        },
      },
    })

    if (!assignment) {
      throw new Error("Bạn không có quyền chỉnh sửa bài tập này")
    }

    if (input.courseId) {
      const course = await db.course.findFirst({
        where: {
          id: input.courseId,
          teacherId: userId,
        },
      })

      if (!course) {
        throw new Error("Bạn không có quyền chỉnh sửa bài tập cho khóa học này")
      }
    }

    const updateData: Partial<{
      title: string
      courseId: string
      instructions: string
      deadline: Date | null
    }> = {}
    if (input.title !== undefined) updateData.title = input.title
    if (input.courseId !== undefined) updateData.courseId = input.courseId
    if (input.instructions !== undefined) updateData.instructions = input.instructions
    if (input.deadline !== undefined)
      updateData.deadline = input.deadline ? new Date(input.deadline) : null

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
