import { SUBMISSION_NOTIFICATIONS } from "@/lib/constants/grading.constants"
import { TEACHER_ROUTES } from "@/lib/constants/routes.constants"
import {
  SUBMISSION_ERROR_MESSAGES,
  SUBMISSION_VALIDATION_MESSAGES,
} from "@/lib/constants/submission.constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { SubmissionService } from "@/lib/hooks/services/submission.service"
import { EntityType, LogAction, NotificationType, SubmissionStatus } from "@prisma/client"
import { Ctx } from "blitz"
import db from "db"

interface SaveStudentSubmissionInput {
  assignmentId: string
  answers: { questionId: string; answer: unknown }[]
  files: {
    questionId?: string
    fileName: string
    objectKey: string
    fileSize?: number
    fileType?: string
  }[]
  lessonId?: string
  notes?: string
  isAutoSubmit?: boolean
}

export default async function saveStudentSubmission(input: SaveStudentSubmissionInput, ctx: Ctx) {
  if (!ctx.session?.userId) {
    return {
      success: false,
      error: SUBMISSION_ERROR_MESSAGES.NOT_AUTHENTICATED,
    }
  }
  const studentId = ctx.session.userId

  try {
    const [assignment, student] = await Promise.all([
      db.assignment.findUniqueOrThrow({
        where: { id: input.assignmentId },
        include: {
          lessons: { include: { module: { include: { course: true } } } },
          AssignmentQuestion: true,
        },
      }),
      db.user.findUniqueOrThrow({ where: { id: studentId } }),
    ])

    if (!input.isAutoSubmit) {
      const questionsRequiringFile = assignment.AssignmentQuestion.filter(
        (q) => q.shouldRequireFileUpload
      )
      for (const question of questionsRequiringFile) {
        if (!input.files.some((f) => f.questionId === question.id && f.objectKey)) {
          return {
            success: false,
            error: SUBMISSION_VALIDATION_MESSAGES.REQUIRED_FILE_MISSING,
          }
        }
      }
    }

    // Find previous submission context
    const submission = await db.submission.findFirst({
      where: {
        assignmentId: input.assignmentId,
        studentId: studentId,
        status: SubmissionStatus.NOT_SUBMITTED,
        ...(input.lessonId ? { lessonId: input.lessonId } : {}),
      },
    })
    if (!submission) {
      return {
        success: false,
        error: SUBMISSION_ERROR_MESSAGES.ASSIGNMENT_NOT_FOUND,
      }
    }

    // Save submission via Service
    const result = await SubmissionService.saveSubmission(submission.id, studentId, {
      answers: input.answers,
      files: input.files,
      lessons: input.lessonId ? [{ id: input.lessonId }] : [],
    })

    // Handle Notifications
    const course = assignment.lessons[0]?.module?.course
    if (course) {
      await db.notification.create({
        data: {
          userId: course.teacherId,
          senderId: studentId,
          courseId: course.id,
          submissionId: result.id,
          type: NotificationType.ASSIGNMENT_SUBMITTED,
          title: SUBMISSION_NOTIFICATIONS.SUBMITTED_TITLE(student.name || "Sinh viên"),
          message: SUBMISSION_NOTIFICATIONS.SUBMITTED_MESSAGE(
            student.name || "Sinh viên",
            assignment.title || "Bài tập"
          ),
          linkUrl: TEACHER_ROUTES.ASSIGNMENT.SUBMISSION.GRADE(input.assignmentId, result.id),
        },
      })
    }

    await logActivity({
      actorId: studentId,
      action: LogAction.CREATE,
      entityType: EntityType.SUBMISSION,
      entityId: result.id,
      metadata: {
        description: `Đã nộp bài tập: ${assignment.title}`,
        assignmentId: input.assignmentId,
        assignmentTitle: assignment.title,
        studentName: student.name,
        answersCount: input.answers.length,
        filesCount: input.files.length,
      },
    }).catch((err) => {
      console.error(err)
    })

    return { success: true, submissionId: result.id, status: result.status }
  } catch (error) {
    console.error(error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : SUBMISSION_ERROR_MESSAGES.ASSIGNMENT_NOT_FOUND,
    }
  }
}
