import { AUTH_ERRORS } from "@/lib/constants"
import { SUBMISSION_ERROR_MESSAGES } from "@/lib/constants/submission.constants"
import { updateEnrollmentsAfterLessons } from "@/lib/hooks/services/enrollment.service"
import { NotificationService } from "@/lib/hooks/services/notification.service"
import { SubmissionStatus } from "@prisma/client"
import db from "db"
import { NextRequest, NextResponse } from "next/server"

async function getExpiredSubmissions() {
  const submissions = await db.submission.findMany({
    where: {
      status: SubmissionStatus.NOT_SUBMITTED,
    },
    select: {
      id: true,
      submittedAt: true,
      assignmentId: true,
      studentId: true,
      lessonId: true,
      assignment: {
        select: {
          id: true,
          duration: true,
          title: true,
          lessons: {
            select: {
              id: true,
              module: {
                select: {
                  course: {
                    select: {
                      id: true,
                      teacherId: true,
                    },
                  },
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
        },
      },
    },
  })

  const expiredSubmissions: Array<{
    id: string
    assignmentId: string
    studentId: string
    lessonId: string | null
    studentName: string | null
    assignmentTitle: string | null
    teacherId: string
  }> = []

  const now = new Date()
  for (const submission of submissions) {
    const submittedAt = new Date(submission.submittedAt)
    const durationMs = (submission.assignment.duration || 0) * 60 * 1000
    const deadline = new Date(submittedAt.getTime() + durationMs)

    if (now >= deadline) {
      const lesson = submission.assignment.lessons[0]
      const courseTeacherId = lesson?.module?.course?.teacherId

      if (courseTeacherId) {
        expiredSubmissions.push({
          id: submission.id,
          assignmentId: submission.assignmentId,
          studentId: submission.studentId,
          lessonId: submission.lessonId,
          studentName: submission.student.name,
          assignmentTitle: submission.assignment.title,
          teacherId: courseTeacherId,
        })
      }
    }
  }

  return expiredSubmissions
}

export async function GET(request: NextRequest) {
  try {
    const apiKey = request.headers.get("x-api-key")
    const expectedKey = process.env.CRON_API_KEY

    if (!expectedKey) {
      throw new Error("CRON_API_KEY is not configured in environment")
    }

    if (apiKey !== expectedKey) {
      return NextResponse.json({ error: AUTH_ERRORS.NOT_AUTHORIZED }, { status: 401 })
    }

    const expiredSubmissions = await getExpiredSubmissions()

    if (expiredSubmissions.length === 0) {
      return NextResponse.json({
        success: true,
        autoSubmittedCount: 0,
        processedSubmissions: [],
        message: SUBMISSION_ERROR_MESSAGES.NO_EXPIRED_SUBMISSIONS,
      })
    }
    const updateResult = await db.submission.updateMany({
      where: {
        id: {
          in: expiredSubmissions.map((s) => s.id),
        },
        status: SubmissionStatus.NOT_SUBMITTED,
      },
      data: {
        status: SubmissionStatus.SUBMITTED,
      },
    })

    // Mark lessons as completed and update progress
    const submissionsByStudent = new Map<string, string[]>()
    for (const submission of expiredSubmissions) {
      if (!submissionsByStudent.has(submission.studentId)) {
        submissionsByStudent.set(submission.studentId, [])
      }
      if (submission.lessonId) {
        const lessons = submissionsByStudent.get(submission.studentId)
        if (lessons) {
          lessons.push(submission.lessonId)
        }
      }
    }

    // Update user progress and enrollments for each student
    const submissionEntries = Array.from(submissionsByStudent.entries())
    for (const [studentId, lessonIds] of submissionEntries) {
      if (lessonIds.length > 0) {
        // Mark lessons as completed
        for (const lessonId of lessonIds) {
          await db.userProgress.upsert({
            where: {
              studentId_lessonId: {
                studentId,
                lessonId,
              },
            },
            update: {
              isCompleted: true,
              completedAt: new Date(),
            },
            create: {
              studentId,
              lessonId,
              isCompleted: true,
              completedAt: new Date(),
            },
          })
        }

        // Update enrollments
        await updateEnrollmentsAfterLessons(db, studentId, lessonIds)
      }
    }

    await NotificationService.notifyAutoSubmittedAssignments(
      expiredSubmissions.map((s) => ({
        teacherId: s.teacherId,
        studentName: s.studentName,
        assignmentId: s.assignmentId,
        assignmentTitle: s.assignmentTitle,
      }))
    )

    return NextResponse.json({
      success: true,
      autoSubmittedCount: updateResult.count,
      processedSubmissions: expiredSubmissions.map((s) => s.id),
      message: `Auto-submitted ${updateResult.count} expired submissions`,
    })
  } catch (error) {
    console.error(SUBMISSION_ERROR_MESSAGES.ERROR_IN_AUTO_SUBMIT, error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
