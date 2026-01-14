"use server"

import { CreateAssignmentInput, CreateAssignmentSchema } from "@/app/(dashboard)/data/schema"
import { DEFAULT_VALUES } from "@/lib/constants/defaults.constants"
import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus, AssignmentType, LogAction, EntityType } from "@prisma/client"
import db from "db"

type Question = NonNullable<CreateAssignmentInput["questions"]>[number]
type FileInput = NonNullable<CreateAssignmentInput["files"]>[number]

const prepareQuestions = (questions: Question[] | undefined, assignmentType: AssignmentType) => {
  if (!questions?.length) return undefined

  const filteredQuestions = questions.filter((q) => {
    const hasQuestion = q.question && q.question.trim().length > 0

    if (assignmentType === AssignmentType.FILL_IN_BLANK) {
      const hasAnswer = q.answer && q.answer.trim().length > 0
      return hasQuestion && hasAnswer
    }

    if (assignmentType === AssignmentType.QUIZ) {
      const hasContent =
        q.content &&
        typeof q.content === "object" &&
        "body" in q.content &&
        q.content.body &&
        q.content.body.trim().length > 0
      return hasQuestion && hasContent
    }

    return false
  })

  if (!filteredQuestions.length) return undefined

  return {
    create: filteredQuestions.map((q) => ({
      question: q.question || "",
      content: q.content || null,
      answer: q.answer || null,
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

  async (input, ctx) => {
    const userId = ctx.session.userId
    const assignment = await db.assignment.create({
      data: {
        title: input.title,
        description: input.description,
        instructions: input.instructions,
        duration: input.duration || DEFAULT_VALUES.MIN_DURATION,
        maxScore: input.maxScore,
        assignmentType: input.assignmentType as AssignmentType,
        assignmentStatus: input.assignmentStatus as AssignmentStatus,
        tags: input.tags || [],
        rubric: input.rubric || [],
        canSubmitLate: input.canSubmitLate || false,
        shouldRequireFileUpload: input.shouldRequireFileUpload ?? true,
        AssignmentQuestion: prepareQuestions(
          input.questions,
          input.assignmentType as AssignmentType
        ),
        attachments: prepareAttachments(input.files),
      },
      include: {
        AssignmentQuestion: true,
        attachments: true,
      },
    })
    await db.systemActivityLog.create({
      data: {
        actorId: userId,
        action: LogAction.CREATE,
        entityType: EntityType.SYSTEM,
        entityId: assignment.id,
        metadata: {
          title: assignment.title,
          type: "ASSIGNMENT",
          description: `Đã tạo bài tập mới: ${assignment.title}`,
        },
      },
    })

    return assignment
  }
)
