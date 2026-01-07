"use server"

import { CreateAssignmentSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus, AssignmentType } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.zod(CreateAssignmentSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId

    const course = await db.course.findFirst({
      where: {
        id: input.courseId,
        teacherId: userId,
      },
    })

    if (!course) {
      throw new Error("Bạn không có quyền tạo bài tập cho khóa học này")
    }

    const assignment = await db.assignment.create({
      data: {
        title: input.title,
        description: input.description,
        instructions: input.instructions,
        courseId: input.courseId,
        deadline: input.deadline ? new Date(input.deadline) : null,
        maxScore: input.maxScore,
        assignmentType: input.assignmentType ? (input.assignmentType as AssignmentType) : undefined,
        assignmentStatus: (input.assignmentStatus as AssignmentStatus) || "DRAFT",
        ...(input.rubric && { rubric: JSON.stringify(input.rubric) }),
        canSubmitLate: input.canSubmitLate,
        shouldRequireFileUpload: input.shouldRequireFileUpload,
        ...(input.files &&
          input.files.length > 0 && {
            attachments: {
              create: input.files.map((file) => ({
                fileName: file.fileName,
                objectKey: file.objectKey,
                fileSize: file.fileSize,
                fileType: file.fileType,
              })),
            },
          }),
      },
    })

    return assignment
  }
)
