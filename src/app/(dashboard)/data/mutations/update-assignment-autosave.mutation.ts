"use server"

import {
  ASSIGNMENT_DEFAULTS,
  ASSIGNMENT_MESSAGES,
  ASSIGNMENT_PATTERNS,
} from "@/lib/constants/assignment.constants"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const UpdateAssignmentAutosaveSchema = z.object({
  id: z.string().uuid(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  instructions: z.string().nullable().optional(),
  duration: z.number().nullable().optional(),
  maxScore: z.number().optional(),
  tags: z.array(z.string()).optional(),
  canSubmitLate: z.boolean().optional(),
  shouldShuffleQuestions: z.boolean().optional(),
  rubric: z.any().optional(),
})

export default resolver.pipe(
  resolver.zod(UpdateAssignmentAutosaveSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId
    const { id, ...updateData } = input

    const assignment = await db.assignment.findFirst({
      where: {
        id,
        createdBy: userId,
      },
    })

    if (!assignment) {
      throw new Error(ASSIGNMENT_MESSAGES.NO_PERMISSION)
    }

    const dataToUpdate = { ...updateData }
    if ("title" in dataToUpdate && dataToUpdate.title === "") {
      const isCurrentlyDefault =
        assignment.title === ASSIGNMENT_DEFAULTS.TITLE ||
        assignment.title?.startsWith(`${ASSIGNMENT_DEFAULTS.TITLE} `)

      if (isCurrentlyDefault) {
        dataToUpdate.title = assignment.title
      } else {
        const match = assignment.title?.match(ASSIGNMENT_PATTERNS.EXTRACT_NUMBER)
        const number = match ? match[1] : ""
        dataToUpdate.title = number
          ? `${ASSIGNMENT_DEFAULTS.TITLE} ${number}`
          : ASSIGNMENT_DEFAULTS.TITLE
      }
    }

    // Filter out empty rubrics (rubrics without title)
    if ("rubric" in dataToUpdate && Array.isArray(dataToUpdate.rubric)) {
      dataToUpdate.rubric = dataToUpdate.rubric.filter(
        (r: { title?: string }) => r.title && r.title.trim()
      )
    }

    const updated = await db.assignment.update({
      where: { id },
      data: dataToUpdate,
    })

    return updated
  }
)
