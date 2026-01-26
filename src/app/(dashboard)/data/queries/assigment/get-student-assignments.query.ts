"use server"

import { AUTH_ERRORS } from "@/lib/constants"
import { AssignmentStatus, SubmissionStatus } from "@prisma/client"
import { Ctx } from "blitz"
import db from "db"

interface StudentAssignmentResult {
  id: string
  title: string | null
  duration: number | null
  assignmentStatus: AssignmentStatus
  courseName: string
  moduleName: string
  submissionStatus: SubmissionStatus | null
  submittedAt: Date | null
  score: number | null
}

interface GetStudentAssignmentsParams {
  courseId?: string
}

interface StudentAssignmentsReturn {
  assignments: StudentAssignmentResult[]
}

export default async function getStudentAssignments(
  params: GetStudentAssignmentsParams | undefined,
  ctx: Ctx
): Promise<StudentAssignmentsReturn> {
  if (!ctx.session?.userId) {
    throw new Error(AUTH_ERRORS.NOT_LOGGED_IN)
  }

  try {
    const userId = ctx.session.userId
    const courseId = (params as GetStudentAssignmentsParams)?.courseId

    const enrollments = await db.enrollment.findMany({
      where: {
        studentId: userId,
        ...(courseId && { courseId }),
      },
      include: {
        course: {
          include: {
            modules: {
              include: {
                lessons: {
                  where: {
                    assignmentId: {
                      not: null,
                    },
                  },
                  include: {
                    assignment: {
                      where: {
                        assignmentStatus: AssignmentStatus.PUBLISHED,
                      },
                      include: {
                        submissions: {
                          where: {
                            studentId: userId,
                          },
                        },
                      },
                    },
                    userProgress: {
                      where: {
                        studentId: userId,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    })

    const assignmentsMap = new Map<string, StudentAssignmentResult>()

    enrollments.forEach((enrollment) => {
      const courseName = enrollment.course.title
      enrollment.course.modules.forEach((module) => {
        const lessonsWithAssignments = module.lessons
          .filter((l) => l.assignment && l.assignmentId)
          .sort((a, b) => a.position - b.position)

        lessonsWithAssignments.forEach((lesson, index) => {
          if (lesson.assignment && lesson.assignmentId) {
            const assignmentId = lesson.assignment.id
            if (assignmentsMap.has(assignmentId)) return

            const submission = lesson.assignment.submissions[0]
            const isCompleted =
              index === 0 ||
              lessonsWithAssignments
                .slice(0, index)
                .every((prev) => prev.userProgress.some((p) => p.isCompleted))

            assignmentsMap.set(assignmentId, {
              id: lesson.assignment.id,
              title: lesson.assignment.title,
              duration: lesson.assignment.duration,
              assignmentStatus: lesson.assignment.assignmentStatus,
              courseName,
              moduleName: module.title,
              submissionStatus: calculateSubmissionStatus(submission, isCompleted),
              submittedAt: submission?.submittedAt || null,
              score: submission?.score || null,
            })
          }
        })
      })
    })

    return {
      assignments: Array.from(assignmentsMap.values()),
    }
  } catch (error) {
    console.error(error)
    throw error
  }
}

function calculateSubmissionStatus(
  submission: { status: SubmissionStatus } | undefined,
  isCompleted: boolean
): SubmissionStatus {
  if (submission) return submission.status
  return isCompleted ? SubmissionStatus.NOT_SUBMITTED : SubmissionStatus.NOT_ASSIGNED
}
