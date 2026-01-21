import { RUBRIC_MUTATION_ERRORS } from "@/lib/constants/assignment.constants"
import { RubricItem } from "@/lib/types/assignment.types"
import { resolver } from "@blitzjs/rpc"
import { Prisma } from "@prisma/client"
import db from "db"
import { z } from "zod"

const UpdateRubricInput = z.object({
  assignmentId: z.string(),
  id: z.string(),
  title: z.string().optional(),
  description: z.string().optional(),
  points: z.number().int().positive().optional(),
})

export default resolver.pipe(
  resolver.zod(UpdateRubricInput),
  resolver.authorize(),
  async (input) => {
    const assignment = await db.assignment.findUnique({
      where: { id: input.assignmentId },
    })

    if (!assignment) {
      throw new Error(RUBRIC_MUTATION_ERRORS.NOT_FOUND)
    }

    const currentRubric = (assignment.rubric as unknown as RubricItem[]) || []
    const rubricIndex = currentRubric.findIndex((item) => item.id === input.id)

    if (rubricIndex === -1) {
      throw new Error(RUBRIC_MUTATION_ERRORS.RUBRIC_ITEM_NOT_FOUND)
    }

    const updatedItem: RubricItem = {
      ...currentRubric[rubricIndex],
      ...(input.title !== undefined && { title: input.title }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.points !== undefined && { points: input.points }),
    }

    const updatedRubric = currentRubric.map((item, idx) =>
      idx === rubricIndex ? updatedItem : item
    )

    await db.assignment.update({
      where: { id: input.assignmentId },
      data: {
        rubric: updatedRubric as unknown as Prisma.InputJsonValue,
      },
    })

    return updatedItem
  }
)
