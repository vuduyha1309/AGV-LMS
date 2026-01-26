import { QUESTION_ERROR_MESSAGES } from "@/lib/constants/assignment.constants"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { resolver } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import db from "db"
import { z } from "zod"

const UpdateQuestionInput = z.object({
  id: z.string(),
  question: z.string().optional().default(""),
  content: z
    .object({
      type: z.enum([QUESTION_TYPE.SINGLE_CHOICE, QUESTION_TYPE.FILL_BLANK]),
      options: z.array(z.string()).min(2, "Phải có ít nhất 2 lựa chọn").optional(),
      body: z.string().optional(),
    })
    .optional(),
  answer: z.record(z.any()).optional(),
  order: z.number().int().optional(),
  shouldRequireFileUpload: z.boolean().optional(),
})

export default resolver.pipe(
  resolver.zod(UpdateQuestionInput),
  resolver.authorize(),
  async (input) => {
    const existingQuestion = await db.assignmentQuestion.findUnique({
      where: { id: input.id },
      include: {
        assignment: true,
      },
    })

    if (!existingQuestion) {
      throw new Error(QUESTION_ERROR_MESSAGES.NOT_FOUND)
    }

    if (existingQuestion.assignment?.assignmentStatus === AssignmentStatus.PUBLISHED) {
      if (input.question && !input.question.trim()) {
        throw new Error(QUESTION_ERROR_MESSAGES.EMPTY_QUESTION_PUBLISHED)
      }
      if (input.answer && Object.keys(input.answer).length === 0) {
        throw new Error(QUESTION_ERROR_MESSAGES.EMPTY_ANSWER_PUBLISHED)
      }
    }

    const question = await db.assignmentQuestion.update({
      where: { id: input.id },
      data: {
        question: input.question,
        content: input.content,
        answer: input.answer,
        order: input.order,
        ...(input.shouldRequireFileUpload !== undefined && {
          shouldRequireFileUpload: input.shouldRequireFileUpload,
        }),
      },
    })

    return question
  }
)
