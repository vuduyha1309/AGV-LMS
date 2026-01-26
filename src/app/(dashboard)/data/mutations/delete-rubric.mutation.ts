import { RUBRIC_MUTATION_ERRORS } from "@/lib/constants/assignment.constants"
import { RubricItem } from "@/lib/types/assignment.types"
import { resolver } from "@blitzjs/rpc"
import { Prisma } from "@prisma/client"
import db from "db"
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
      throw new Error(RUBRIC_MUTATION_ERRORS.NOT_FOUND)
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
