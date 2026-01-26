"use server"

import { SUBMISSION_NOTIFICATIONS } from "@/lib/constants/grading.constants"
import { TEACHER_ROUTES } from "@/lib/constants/routes.constants"
import {
  SUBMISSION_ERROR_MESSAGES,
  SUBMISSION_VALIDATION_MESSAGES,
} from "@/lib/constants/submission.constants"
import { NotificationType, SubmissionStatus } from "@prisma/client"
import { Ctx } from "blitz"
import db from "db"

interface SaveStudentSubmissionInput {
  assignmentId: string
  answers: {
    questionId: string
    answer: unknown
  }[]
  files: {
    questionId?: string
    fileName: string
    objectKey: string
    fileSize?: number
    fileType?: string
  }[]
  lessonId?: string
  notes?: string
}

export default async function saveStudentSubmission(input: SaveStudentSubmissionInput, ctx: Ctx) {
  if (!ctx.session?.userId) {
    throw new Error(SUBMISSION_ERROR_MESSAGES.NOT_AUTHENTICATED)
  }

  try {
    const studentId = ctx.session.userId

    // Fetch assignment with ALL lessons linked to it (not just first one)
    // We'll mark all of them as completed when student submits
    const [assignment, student] = await Promise.all([
      db.assignment.findUniqueOrThrow({
        where: { id: input.assignmentId },
        include: {
          lessons: {
            include: {
              module: {
                include: {
                  course: {
                    select: {
                      id: true,
                      title: true,
                      teacherId: true,
                    },
                  },
                },
              },
            },
          },
          AssignmentQuestion: {
            select: {
              id: true,
              shouldRequireFileUpload: true,
            },
          },
        },
      }),
      db.user.findUniqueOrThrow({
        where: { id: studentId },
      }),
    ])

    // Validate required files before accepting submission
    const questionsRequiringFile = assignment.AssignmentQuestion.filter(
      (q) => q.shouldRequireFileUpload === true
    )

    if (questionsRequiringFile.length > 0) {
      for (const question of questionsRequiringFile) {
        const hasFile = input.files.some((f) => f.questionId === question.id && f.objectKey)
        if (!hasFile) {
          throw new Error(SUBMISSION_VALIDATION_MESSAGES.REQUIRED_FILE_MISSING)
        }
      }
    }

    // Find draft submission (auto-created when lesson created with ASSIGNMENT type)
    const submission = await db.submission.findFirst({
      where: {
        assignmentId: input.assignmentId,
        studentId: studentId,
        status: SubmissionStatus.NOT_SUBMITTED,
      },
    })

    if (!submission) {
      throw new Error(SUBMISSION_ERROR_MESSAGES.ASSIGNMENT_NOT_FOUND)
    }

    const result = await db.$transaction(async (tx) => {
      // Mark submission as submitted with timestamp
      const updatedSubmission = await tx.submission.update({
        where: { id: submission.id },
        data: {
          status: SubmissionStatus.SUBMITTED,
          submittedAt: new Date(),
        },
      })

      // Save student answers (delete old ones first in case of resubmission)
      if (input.answers.length > 0) {
        await tx.submissionAnswer.deleteMany({
          where: {
            submissionId: updatedSubmission.id,
          },
        })

        await tx.submissionAnswer.createMany({
          data: input.answers.map((answer) => ({
            submissionId: updatedSubmission.id,
            assignmentQuestionId: answer.questionId,
            answer: JSON.parse(JSON.stringify(answer.answer)),
          })),
        })
      }

      if (input.files.length > 0) {
        await tx.submissionFile.createMany({
          data: input.files.map((file) => ({
            submissionId: updatedSubmission.id,
            assignmentQuestionId: file.questionId || null,
            fileName: file.fileName,
            objectKey: file.objectKey,
            fileSize: file.fileSize,
            fileType: file.fileType,
          })),
        })
      }

      // Mark lessons as completed when student submits assignment
      // An assignment can link to multiple lessons (video, text, assignment itself)
      if (assignment.lessons.length > 0) {
        for (const lesson of assignment.lessons) {
          if (lesson.module?.course?.id) {
            await tx.userProgress.upsert({
              where: {
                studentId_lessonId: {
                  studentId: studentId,
                  lessonId: lesson.id,
                },
              },
              update: {
                isCompleted: true,
                completedAt: new Date(),
              },
              create: {
                studentId: studentId,
                lessonId: lesson.id,
                isCompleted: true,
                completedAt: new Date(),
              },
            })
          }
        }
      }

      return updatedSubmission
    })

    const courseTeacherId = assignment.lessons[0]?.module?.course?.teacherId
    const courseId = assignment.lessons[0]?.module?.course?.id

    if (courseTeacherId && courseId) {
      await db.notification.create({
        data: {
          userId: courseTeacherId,
          senderId: studentId,
          courseId: courseId,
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

    return {
      success: true,
      submissionId: result.id,
      status: result.status,
    }
  } catch (error) {
    console.error(error)
    throw error
  }
}
