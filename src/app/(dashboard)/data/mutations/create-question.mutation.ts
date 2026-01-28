import { ASSIGNMENT_VALIDATION } from "@/lib/constants/assignment.constants"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const CreateQuestionInput = z.object({
  assignmentId: z.string(),
  question: z
    .string()
    .max(
      ASSIGNMENT_VALIDATION.QUESTION_TEXT_MAX_LENGTH,
      `Câu hỏi không được vượt quá ${ASSIGNMENT_VALIDATION.QUESTION_TEXT_MAX_LENGTH} ký tự`
    )
    .optional()
    .default(""),
  content: z
    .object({
      type: z.enum([QUESTION_TYPE.SINGLE_CHOICE, QUESTION_TYPE.FILL_BLANK]),
      options: z
        .array(
          z
            .string()
            .max(
              ASSIGNMENT_VALIDATION.QUESTION_OPTION_MAX_LENGTH,
              `Lựa chọn không được vượt quá ${ASSIGNMENT_VALIDATION.QUESTION_OPTION_MAX_LENGTH} ký tự`
            )
        )
        .min(2, "Phải có ít nhất 2 lựa chọn")
        .optional(),
    })
    .optional(),
  answer: z.record(z.any()).optional(),
  order: z.number().int().optional(),
})

export default resolver.pipe(
  resolver.zod(CreateQuestionInput),
  resolver.authorize(),
  async (input) => {
    const assignment = await db.assignment.findUnique({
      where: { id: input.assignmentId },
    })

    if (!assignment) {
      throw new Error("Assignment not found")
    }

    const question = await db.assignmentQuestion.create({
      data: {
        assignmentId: input.assignmentId,
        question: input.question,
        content: input.content,
        answer: input.answer,
        order: input.order,
      },
    })

    return question
  }
)
