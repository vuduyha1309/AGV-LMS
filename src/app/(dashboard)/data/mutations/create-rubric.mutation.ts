import { ASSIGNMENT_ERROR_MESSAGES } from "@/lib/constants/assignment.constants"
import { RubricItem } from "@/lib/types/assignment.types"
import { resolver } from "@blitzjs/rpc"
import { Prisma } from "@prisma/client"
import db from "db"
import { z } from "zod"

const CreateRubricInput = z.object({
  assignmentId: z.string(),
  title: z.string().optional().default(""),
  description: z.string().optional().default(""),
  points: z.number().int().positive("Điểm phải lớn hơn 0"),
})

export default resolver.pipe(
  resolver.zod(CreateRubricInput),
  resolver.authorize(),
  async (input) => {
    const assignment = await db.assignment.findUnique({
      where: { id: input.assignmentId },
    })

    if (!assignment) {
      throw new Error(ASSIGNMENT_ERROR_MESSAGES.NOT_FOUND)
    }

    const currentRubric = (assignment.rubric as unknown as RubricItem[]) || []
    const newRubricItem: RubricItem = {
      id: Math.random().toString(36).substr(2, 9),
      title: input.title,
      description: input.description,
      points: input.points,
    }

    const updatedRubric = [...currentRubric, newRubricItem]

    await db.assignment.update({
      where: { id: input.assignmentId },
      data: {
        rubric: updatedRubric as unknown as Prisma.InputJsonValue,
      },
    })

    return newRubricItem
  }
)
