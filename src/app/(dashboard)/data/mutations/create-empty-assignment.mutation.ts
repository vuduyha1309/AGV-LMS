"use server"

import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.authorize(),

  async (_, ctx) => {
    const userId = ctx.session.userId

    const assignment = await db.assignment.create({
      data: {
        title: "Bài tập không có tên",
        description: null,
        instructions: null,
        duration: null,
        maxScore: 100,
        assignmentStatus: AssignmentStatus.INITIAL,
        tags: [],
        rubric: undefined,
        canSubmitLate: false,
        shouldRequireFileUpload: true,
        createdBy: userId,
      },
    })

    return assignment
  }
)
