import { QUESTION_TYPE } from "@/lib/constants"
import { ASSIGNMENT_DEFAULTS, ASSIGNMENT_MESSAGES } from "@/lib/constants/assignment.constants"
import { AssignmentQuestion } from "@prisma/client"

export function validatePublishedAssignment(
  input: { title?: string; duration?: number; instructions?: string },
  questions: AssignmentQuestion[]
) {
  const isDefaultTitle =
    input.title === ASSIGNMENT_DEFAULTS.TITLE ||
    (input.title && input.title.startsWith(`${ASSIGNMENT_DEFAULTS.TITLE} `))

  if (!input.title || (!isDefaultTitle && input.title.trim() === "")) {
    throw new Error(ASSIGNMENT_MESSAGES.INVALID_TITLE)
  }

  if (!input.duration || input.duration <= 0) {
    throw new Error(ASSIGNMENT_MESSAGES.INVALID_DURATION)
  }

  if (!input.instructions || !input.instructions.trim()) {
    throw new Error(ASSIGNMENT_MESSAGES.INVALID_INSTRUCTIONS)
  }

  if (questions.length === 0) {
    throw new Error(ASSIGNMENT_MESSAGES.NO_QUESTIONS)
  }

  for (const question of questions) {
    if (!question.question || !question.question.trim()) {
      throw new Error(`${ASSIGNMENT_MESSAGES.EMPTY_QUESTION} (Câu ${question.order || 1})`)
    }

    if (!question.answer) {
      throw new Error(`${ASSIGNMENT_MESSAGES.EMPTY_ANSWER} (Câu ${question.order || 1})`)
    }

    if (question.content && typeof question.content === "object") {
      const content = question.content as Record<string, unknown>
      if (content.type === QUESTION_TYPE.SINGLE_CHOICE) {
        const options = Array.isArray(content.options) ? content.options : []
        if (options.length < 2) {
          throw new Error(
            `${ASSIGNMENT_MESSAGES.INSUFFICIENT_OPTIONS} (Câu ${question.order || 1})`
          )
        }

        const emptyOptions = options.filter(
          (opt: unknown) => typeof opt !== "string" || !opt.trim()
        )
        if (emptyOptions.length > 0) {
          throw new Error(`${ASSIGNMENT_MESSAGES.EMPTY_OPTIONS} (Câu ${question.order || 1})`)
        }
      }
    }
  }
}
