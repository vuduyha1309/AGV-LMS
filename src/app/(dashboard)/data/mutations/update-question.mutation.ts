import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const UpdateQuestionInput = z.object({
  id: z.string(),
  question: z.string().optional().default(""),
  content: z
    .object({
      type: z.enum([QUESTION_TYPE.SINGLE_CHOICE, QUESTION_TYPE.FILL_BLANK]),
      options: z.array(z.string()).optional(),
      body: z.string().optional(),
    })
    .optional(),
  answer: z.record(z.any()).optional(),
})

export default resolver.pipe(
  resolver.zod(UpdateQuestionInput),
  resolver.authorize(),
  async (input) => {
    const question = await db.assignmentQuestion.update({
      where: { id: input.id },
      data: {
        question: input.question,
        content: input.content,
        answer: input.answer,
      },
    })

    return question
  }
)
