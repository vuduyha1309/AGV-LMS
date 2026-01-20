"use server"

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
  notes?: string
}

export default async function saveStudentSubmission(input: SaveStudentSubmissionInput, ctx: Ctx) {
  if (!ctx.session?.userId) {
    throw new Error("Not authenticated")
  }

  try {
    const studentId = ctx.session.userId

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
        },
      }),
      db.user.findUniqueOrThrow({
        where: { id: studentId },
      }),
    ])

    // Create submission with SUBMITTED status when submitting
    const submission = await db.submission.create({
      data: {
        assignmentId: input.assignmentId,
        studentId: studentId,
        status: SubmissionStatus.SUBMITTED,
        submittedAt: new Date(),
      },
    })

    if (input.answers.length > 0) {
      await db.submissionAnswer.deleteMany({
        where: {
          submissionId: submission.id,
        },
      })

      await db.submissionAnswer.createMany({
        data: input.answers.map((answer) => ({
          submissionId: submission.id,
          assignmentQuestionId: answer.questionId,
          answer: JSON.parse(JSON.stringify(answer.answer)),
        })),
      })
    }

    if (input.files.length > 0) {
      await db.submissionFile.createMany({
        data: input.files.map((file) => ({
          submissionId: submission.id,
          assignmentQuestionId: file.questionId || null,
          fileName: file.fileName,
          objectKey: file.objectKey,
          fileSize: file.fileSize,
          fileType: file.fileType,
        })),
      })
    }

    const courseTeacherId = assignment.lessons[0]?.module?.course?.teacherId
    const courseId = assignment.lessons[0]?.module?.course?.id

    if (courseTeacherId && courseId) {
      await db.notification.create({
        data: {
          userId: courseTeacherId,
          senderId: studentId,
          courseId: courseId,
          submissionId: submission.id,
          type: NotificationType.ASSIGNMENT_SUBMITTED,
          title: `${student.name} đã nộp bài tập`,
          message: `${student.name} đã nộp bài tập "${assignment.title}"`,
          linkUrl: `/teacher/assignments/${input.assignmentId}/submissions/${submission.id}`,
        },
      })
    }

    return {
      success: true,
      submissionId: submission.id,
      status: submission.status,
    }
  } catch (error) {
    console.error("Error saving student submission:", error)
    throw error
  }
}
