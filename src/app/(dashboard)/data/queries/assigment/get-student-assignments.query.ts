"use server"

import { AUTH_ERRORS } from "@/lib/constants"
import { AssignmentStatus, SubmissionStatus } from "@prisma/client"
import { Ctx } from "blitz"
import db from "db"

interface StudentAssignmentResult {
  id: string
  uniqueKey: string
  title: string | null
  duration: number | null
  assignmentStatus: AssignmentStatus
  courseName: string
  moduleName: string
  lessonId: string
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

    const assignmentsList: StudentAssignmentResult[] = []

    enrollments.forEach((enrollment) => {
      const courseName = enrollment.course.title
      enrollment.course.modules.forEach((module) => {
        const lessonsWithAssignments = module.lessons
          .filter((l) => l.assignment && l.assignmentId)
          .sort((a, b) => a.position - b.position)

        lessonsWithAssignments.forEach((lesson, index) => {
          if (lesson.assignment && lesson.assignmentId) {
            const submission = lesson.assignment.submissions.find((s) => s.lessonId === lesson.id)
            const isCompleted =
              index === 0 ||
              lessonsWithAssignments
                .slice(0, index)
                .every((prev) => prev.userProgress.some((p) => p.isCompleted))

            assignmentsList.push({
              id: lesson.assignment.id,
              uniqueKey: `${lesson.assignment.id}-${enrollment.courseId}-${module.id}`,
              title: lesson.assignment.title,
              duration: lesson.assignment.duration,
              assignmentStatus: lesson.assignment.assignmentStatus,
              courseName,
              moduleName: module.title,
              lessonId: lesson.id,
              submissionStatus: calculateSubmissionStatus(submission, isCompleted),
              submittedAt: submission?.submittedAt || null,
              score: submission?.score || null,
            })
          }
        })
      })
    })

    assignmentsList.sort((a, b) => {
      const titleA = a.title || ""
      const titleB = b.title || ""
      return titleA.localeCompare(titleB)
    })

    return {
      assignments: assignmentsList,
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
