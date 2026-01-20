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

    const assignmentsList: StudentAssignmentResult[] = []

    enrollments.forEach((enrollment) => {
      const courseName = enrollment.course.title
      enrollment.course.modules.forEach((module) => {
        module.lessons.forEach((lesson) => {
          if (lesson.assignment && lesson.assignmentId) {
            const submission = lesson.assignment.submissions[0]
            // Check if lesson is completed by student
            const lessonCompleted = lesson.userProgress.some((p) => p.isCompleted)

            // Determine submission status
            let submissionStatus = submission?.status || SubmissionStatus.NOT_ASSIGNED
            if (lessonCompleted && !submission) {
              submissionStatus = SubmissionStatus.NOT_ASSIGNED
            } else if (submission) {
              submissionStatus = submission.status
            }

            assignmentsList.push({
              id: lesson.assignment.id,
              title: lesson.assignment.title,
              duration: lesson.assignment.duration,
              assignmentStatus: lesson.assignment.assignmentStatus,
              courseName,
              moduleName: module.title,
              submissionStatus,
              submittedAt: submission?.submittedAt || null,
              score: submission?.score || null,
            })
          }
        })
      })
    })

    return {
      assignments: assignmentsList,
    }
  } catch (error) {
    console.error("Error fetching student assignments:", error)
    throw error
  }
}
