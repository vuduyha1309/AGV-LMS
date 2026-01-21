"use server"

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
    throw new Error("Not authenticated")
  }

  try {
    const studentId = ctx.session.userId

    // Verify submission belongs to current user
    const submission = await db.submission.findUniqueOrThrow({
      where: { id: input.submissionId },
    })

    if (submission.studentId !== studentId) {
      throw new Error("Unauthorized")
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
      `Failed to autosave answers: ${error instanceof Error ? error.message : String(error)}`
    )
  }
}
