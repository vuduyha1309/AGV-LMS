"use server"

import { SUBMISSION_ERROR_MESSAGES } from "@/lib/constants/submission.constants"
import { Ctx } from "blitz"
import db from "db"

interface AutosaveSubmissionAnswersInput {
  submissionId: string
  assignmentId: string
  answers: {
    questionId: string
    answer: unknown
  }[]
}

export default async function autosaveSubmissionAnswers(
  input: AutosaveSubmissionAnswersInput,
  ctx: Ctx
) {
  if (!ctx.session?.userId) {
    throw new Error(SUBMISSION_ERROR_MESSAGES.NOT_AUTHENTICATED)
  }

  try {
    const studentId = ctx.session.userId

    // Verify submission belongs to current user
    const submission = await db.submission.findUniqueOrThrow({
      where: { id: input.submissionId },
    })

    if (submission.studentId !== studentId) {
      throw new Error(SUBMISSION_ERROR_MESSAGES.UNAUTHORIZED)
    }

    // Delete existing answers
    if (input.answers.length > 0) {
      await db.submissionAnswer.deleteMany({
        where: {
          submissionId: input.submissionId,
        },
      })

      // Create new answers
      await db.submissionAnswer.createMany({
        data: input.answers.map((answer) => ({
          submissionId: input.submissionId,
          assignmentQuestionId: answer.questionId,
          answer: JSON.parse(JSON.stringify(answer.answer)),
        })),
      })
    }

    return { success: true }
  } catch (error) {
    console.error("Error autosaving submission answers:", error)
    throw new Error(
      `${SUBMISSION_ERROR_MESSAGES.FAILED_TO_AUTOSAVE_ANSWERS}: ${
        error instanceof Error ? error.message : String(error)
      }`
    )
  }
}
