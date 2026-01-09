"use server"

import { CreateAssignmentInput, CreateAssignmentSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus, AssignmentType } from "@prisma/client"
import db from "db"

type Question = NonNullable<CreateAssignmentInput["questions"]>[number]
type FileInput = NonNullable<CreateAssignmentInput["files"]>[number]

const prepareQuestions = (questions: Question[] | undefined) => {
  if (!questions?.length) return undefined
  return {
    create: questions.map((q) => ({
      question: q.question,
      content: q.content,
      answer: q.answer,
    })),
  }
}

const prepareAttachments = (files: FileInput[] | undefined) => {
  if (!files?.length) return undefined
  return {
    create: files.map((file) => ({
      fileName: file.fileName,
      objectKey: file.objectKey,
      fileSize: file.fileSize,
      fileType: file.fileType,
    })),
  }
}

export default resolver.pipe(
  resolver.zod(CreateAssignmentSchema),
  resolver.authorize(),

  async (input) => {
    const assignment = await db.assignment.create({
      data: {
        title: input.title,
        description: input.description,
        instructions: input.instructions,
        duration: input.duration || 0,
        maxScore: input.maxScore,
        assignmentType: input.assignmentType as AssignmentType,
        assignmentStatus: (input.assignmentStatus as AssignmentStatus) || "DRAFT",
        tags: input.tags || [],
        rubric: input.rubric || [],
        canSubmitLate: input.canSubmitLate || false,
        shouldRequireFileUpload: input.shouldRequireFileUpload ?? true,
        AssignmentQuestion: prepareQuestions(input.questions),
        attachments: prepareAttachments(input.files),
      },
      include: {
        AssignmentQuestion: true,
        attachments: true,
      },
    })

    return assignment
  }
)
