"use server"

import { CreateAssignmentSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus, AssignmentType } from "@prisma/client"
import db from "db"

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
        AssignmentQuestion:
          input.questions && input.questions.length > 0
            ? {
                create: input.questions.map((q) => ({
                  question: q.question,
                  content: q.content,
                  answer: q.answer,
                })),
              }
            : undefined,
        attachments:
          input.files && input.files.length > 0
            ? {
                create: input.files.map((file) => ({
                  fileName: file.fileName,
                  objectKey: file.objectKey,
                  fileSize: file.fileSize,
                  fileType: file.fileType,
                })),
              }
            : undefined,
      },
      include: {
        AssignmentQuestion: true,
        attachments: true,
      },
    })

    return assignment
  }
)
