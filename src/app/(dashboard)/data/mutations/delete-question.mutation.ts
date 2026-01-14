import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const DeleteQuestionInput = z.object({
  id: z.string(),
})

export default resolver.pipe(
  resolver.zod(DeleteQuestionInput),
  resolver.authorize(),
  async (input) => {
    await db.assignmentQuestion.delete({
      where: { id: input.id },
    })

    return { success: true }
  }
)
