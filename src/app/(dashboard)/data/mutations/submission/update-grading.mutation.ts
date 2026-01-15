"use server"

import { Ctx } from "blitz"
import db, { SubmissionStatus } from "db"

interface UpdateGradingInput {
  submissionId: string
  score: number
  feedback: string
}

export default async function updateGrading(
  { submissionId, score, feedback }: UpdateGradingInput,
  ctx: Ctx
) {
  try {
    const submission = await db.submission.findUniqueOrThrow({
      where: { id: submissionId },
      select: {
        studentId: true,
        assignment: {
          select: {
            title: true,
          },
        },
      },
    })

    const updatedSubmission = await db.submission.update({
      where: { id: submissionId },
      data: {
        score,
        feedback,
        status: SubmissionStatus.GRADED,
        gradedAt: new Date(),
      },
      select: {
        id: true,
        score: true,
        feedback: true,
        status: true,
      },
    })

    await db.notification.create({
      data: {
        userId: submission.studentId,
        senderId: ctx.session?.userId,
        submissionId,
        type: "ASSIGNMENT_GRADED",
        title: `Bài tập "${submission.assignment.title}" đã được chấm`,
        message: `Giáo viên đã chấm bài tập của bạn. Điểm: ${score}/100`,
        isRead: false,
      },
    })

    return updatedSubmission
  } catch (error) {
    throw new Error(
      `Failed to update grading: ${error instanceof Error ? error.message : "Unknown error"}`
    )
  }
}
