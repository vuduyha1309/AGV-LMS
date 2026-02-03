"use server"

import { AUTH_ERRORS } from "@/lib/constants"
import { GRADING_ERROR_MESSAGES, GRADING_NOTIFICATIONS } from "@/lib/constants/grading.constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { Ctx } from "blitz"
import db, { EntityType, LogAction, NotificationType, SubmissionStatus } from "db"

interface SaveSubmissionGradeInput {
  submissionId: string
  score: number
  feedback: string
}

export default async function saveSubmissionGrade(input: SaveSubmissionGradeInput, ctx: Ctx) {
  if (!ctx.session?.userId) {
    throw new Error(AUTH_ERRORS.NOT_AUTHORIZED)
  }

  const { submissionId, score, feedback } = input

  const submission = await db.submission.findUniqueOrThrow({
    where: { id: submissionId },
    include: {
      lesson: {
        include: {
          module: {
            include: {
              course: {
                select: {
                  id: true,
                  teacherId: true,
                  title: true,
                },
              },
            },
          },
        },
      },
      student: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      assignment: {
        select: {
          id: true,
          title: true,
          maxScore: true,
        },
      },
    },
  })

  if (!submission.lesson?.module.course) {
    throw new Error(GRADING_ERROR_MESSAGES.LESSON_NOT_FOUND)
  }

  // Validate score
  if (score < 0 || score > submission.assignment.maxScore) {
    throw new Error(
      GRADING_ERROR_MESSAGES.INVALID_SCORE.replace(
        "{maxScore}",
        String(submission.assignment.maxScore)
      )
    )
  }

  const updatedSubmission = await db.submission.update({
    where: { id: submissionId },
    data: {
      score,
      feedback: feedback || null,
      status: SubmissionStatus.GRADED,
      gradedAt: new Date(),
    },
    include: {
      assignment: {
        select: {
          id: true,
          title: true,
        },
      },
    },
  })

  await db.notification.create({
    data: {
      userId: submission.student.id,
      type: NotificationType.ASSIGNMENT_GRADED,
      title: GRADING_NOTIFICATIONS.GRADED_TITLE,
      message: GRADING_NOTIFICATIONS.GRADED_MESSAGE(
        updatedSubmission.assignment.title || "Assignment",
        score
      ),
      submissionId: submissionId,
      isRead: false,
    },
  })

  // Log activity
  await logActivity({
    actorId: ctx.session.userId,
    action: LogAction.UPDATE,
    entityType: EntityType.SUBMISSION,
    entityId: submissionId,
    metadata: {
      description: `Đã chấm điểm: ${updatedSubmission.assignment.title} - SV: ${submission.student.name} (${score}/${submission.assignment.maxScore} điểm)`,
      score,
      feedback,
      studentId: submission.student.id,
      assignmentId: updatedSubmission.assignment.id,
      assignmentTitle: updatedSubmission.assignment.title,
    },
  }).catch((err) => {
    console.error("Failed to write activity log", err)
  })

  return updatedSubmission
}
