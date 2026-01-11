"use server"

import { UpdateAssignmentSchema } from "@/app/(dashboard)/data/schema/update-assignment.schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

const prepareQuestions = (
  questions: { id?: string; question: string; content?: unknown; answer?: unknown }[] | undefined
) => {
  if (!questions?.length) return undefined

  return {
    deleteMany: {},
    create: questions.map((q) => ({
      question: q.question || "",
      content: q.content || null,
      answer: q.answer || null,
    })),
  }
}

const prepareAttachments = (
  files:
    | {
        id?: string
        fileName: string
        objectKey: string
        fileSize?: number | null
        fileType?: string | null
      }[]
    | undefined
) => {
  if (!files?.length) return undefined

  return {
    deleteMany: {},
    create: files.map((file) => ({
      fileName: file.fileName,
      objectKey: file.objectKey,
      fileSize: file.fileSize,
      fileType: file.fileType,
    })),
  }
}

export default resolver.pipe(
  resolver.zod(UpdateAssignmentSchema),
  resolver.authorize(),

  async (input) => {
    const assignment = await db.assignment.findFirst({
      where: {
        id: input.id,
      },
    })

    if (!assignment) {
      throw new Error("Bạn không có quyền chỉnh sửa bài tập này")
    }

    const updateData: Record<
      string,
      string | number | string[] | boolean | unknown | Record<string, unknown>
    > = {}

    if (input.title !== undefined) updateData.title = input.title
    if (input.instructions !== undefined) updateData.instructions = input.instructions
    if (input.description !== undefined) updateData.description = input.description
    if (input.duration !== undefined) updateData.duration = input.duration
    if (input.maxScore !== undefined) updateData.maxScore = input.maxScore
    if (input.tags !== undefined) updateData.tags = input.tags
    if (input.rubric !== undefined) updateData.rubric = input.rubric
    if (input.canSubmitLate !== undefined) updateData.canSubmitLate = input.canSubmitLate
    if (input.shouldRequireFileUpload !== undefined)
      updateData.shouldRequireFileUpload = input.shouldRequireFileUpload

    if (input.questions !== undefined) {
      updateData.AssignmentQuestion = prepareQuestions(input.questions)
    }

    if (input.files !== undefined) {
      updateData.attachments = prepareAttachments(input.files)
    }

    const updatedAssignment = await db.assignment.update({
      where: {
        id: input.id,
      },
      data: updateData,
      include: {
        AssignmentQuestion: true,
        attachments: true,
      },
    })

    return updatedAssignment
  }
)
