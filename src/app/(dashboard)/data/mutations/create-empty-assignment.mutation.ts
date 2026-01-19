"use server"

import { ASSIGNMENT_DEFAULTS } from "@/lib/constants/assignment.constants"
import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.authorize(),

  async (_, ctx) => {
    const userId = ctx.session.userId

    // Count existing assignments with default title (created by this user)
    const assignmentCount = await db.assignment.count({
      where: {
        createdBy: userId,
        title: {
          startsWith: ASSIGNMENT_DEFAULTS.TITLE,
        },
      },
    })

    // Generate title with sequential number
    const titleWithNumber = `${ASSIGNMENT_DEFAULTS.TITLE} ${assignmentCount + 1}`

    const assignment = await db.assignment.create({
      data: {
        title: titleWithNumber,
        description: ASSIGNMENT_DEFAULTS.DESCRIPTION,
        instructions: ASSIGNMENT_DEFAULTS.INSTRUCTIONS,
        duration: null,
        maxScore: ASSIGNMENT_DEFAULTS.MAX_SCORE,
        assignmentStatus: AssignmentStatus.DRAFT,
        tags: [],
        rubric: undefined,
        canSubmitLate: ASSIGNMENT_DEFAULTS.CAN_SUBMIT_LATE,
        shouldRequireFileUpload: ASSIGNMENT_DEFAULTS.SHOULD_REQUIRE_FILE_UPLOAD,
        createdBy: userId,
      },
    })

    return assignment
  }
)
