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
        title: "Bài tập chưa có tiêu đề",
        description: "",
        instructions: "",
        duration: 0,
        maxScore: 100,
        assignmentStatus: AssignmentStatus.DRAFT,
        tags: [],
        rubric: [],
        canSubmitLate: false,
        shouldRequireFileUpload: true,
        createBy: userId,
      },
    })

    return assignment
  }
)
