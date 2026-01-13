"use server"

import { CreateAssignmentSchema } from "@/app/(dashboard)/data/schema/create-assignment/create-assignment.schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const UpdateCompleteAssignmentSchema = CreateAssignmentSchema.and(
  z.object({
    id: z.string(),
  })
)

export default resolver.pipe(
  resolver.zod(UpdateCompleteAssignmentSchema),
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
      throw new Error("Bạn không có quyền chỉnh sửa bài tập này")
    }

    // Delete existing questions and attachments
    await db.assignmentQuestion.deleteMany({
      where: { assignmentId: input.id },
    })

    const updatedAssignment = await db.assignment.update({
      where: { id: input.id },
      data: {
        title: input.title,
        description: input.description,
        instructions: input.instructions,
        duration: input.duration,
        maxScore: input.maxScore,
        assignmentStatus: input.assignmentStatus,
        tags: input.tags,
        rubric: input.rubric,
        canSubmitLate: input.canSubmitLate,
        shouldRequireFileUpload: input.shouldRequireFileUpload,
        updatedAt: new Date(),
      },
    })

    // if (input.questions && input.questions.length > 0) {
    //   await db.assignmentQuestion.createMany({
    //     data: input.questions.map((q, index) => ({
    //       assignmentId: input.id,
    //       question: q.question,
    //       content: q.content,
    //       answer: q.answer,
    //       position: index,
    //     })),
    //   })
    // }

    if (input.files && input.files.length > 0) {
      await db.assignmentFile.createMany({
        data: input.files.map((f) => ({
          assignmentId: input.id,
          fileName: f.fileName,
          objectKey: f.objectKey,
          fileSize: f.fileSize,
          fileType: f.fileType,
        })),
      })
    }

    return updatedAssignment
  }
)
