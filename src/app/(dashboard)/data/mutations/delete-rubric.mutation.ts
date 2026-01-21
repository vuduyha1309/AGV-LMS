import { RubricItem } from "@/lib/types/assignment.types"
import { resolver } from "@blitzjs/rpc"
import { Prisma } from "@prisma/client"
import db from "db"
import { ASSIGNMENT_ERROR_MESSAGES } from "@/lib/constants/assignment.constants"
import { z } from "zod"

const DeleteRubricInput = z.object({
  assignmentId: z.string(),
  id: z.string(),
})

export default resolver.pipe(
  resolver.zod(DeleteRubricInput),
  resolver.authorize(),
  async (input) => {
    const assignment = await db.assignment.findUnique({
      where: { id: input.assignmentId },
    })

    if (!assignment) {
      throw new Error(ASSIGNMENT_ERROR_MESSAGES.NOT_FOUND)
    }

    const currentRubric = (assignment.rubric as unknown as RubricItem[]) || []
    const updatedRubric = currentRubric.filter((item) => item.id !== input.id)

    await db.assignment.update({
      where: { id: input.assignmentId },
      data: {
        rubric: updatedRubric as unknown as Prisma.InputJsonValue,
      },
    })

    return true
  }
)
