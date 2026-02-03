"use server"

import { ASSIGNMENT_DEFAULTS } from "@/lib/constants/assignment.constants"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus, EntityType, LogAction } from "@prisma/client"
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

    const titleWithNumber = `${ASSIGNMENT_DEFAULTS.TITLE} ${assignmentCount + 1}`

    const assignment = await db.assignment.create({
      data: {
        title: titleWithNumber,
        description: ASSIGNMENT_DEFAULTS.DESCRIPTION,
        instructions: ASSIGNMENT_DEFAULTS.INSTRUCTIONS,
        duration: ASSIGNMENT_DEFAULTS.DURATION,
        maxScore: ASSIGNMENT_DEFAULTS.MAX_SCORE,
        assignmentStatus: AssignmentStatus.DRAFT,
        tags: [],
        rubric: [
          {
            id: Math.random().toString(36).substr(2, 9),
            title: "",
            description: "",
            points: 1,
          },
        ],
        createdBy: userId,
        AssignmentQuestion: {
          create: {
            question: "",
            content: {
              type: QUESTION_TYPE.SINGLE_CHOICE,
              options: ["", "", "", ""],
            },
            answer: {},
            order: 1,
            shouldRequireFileUpload: false,
          },
        },
      },
      include: {
        AssignmentQuestion: true,
      },
    })

    await logActivity({
      actorId: userId,
      action: LogAction.CREATE,
      entityType: EntityType.EXAM,
      entityId: assignment.id,
      metadata: {
        description: `Đã tạo bài tập mới: ${assignment.title}`,
        title: assignment.title,
      },
    })

    return assignment
  }
)
