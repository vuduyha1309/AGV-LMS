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
        // Get all lessons with assignments in this module, sorted by position
        const lessonsWithAssignments = module.lessons
          .filter((l) => l.assignment && l.assignmentId)
          .sort((a, b) => a.position - b.position)

        lessonsWithAssignments.forEach((lesson, index) => {
          if (lesson.assignment && lesson.assignmentId) {
            const submission = lesson.assignment.submissions[0]
            // Check if lesson is completed by student
            const lessonCompleted = lesson.userProgress.some((p) => p.isCompleted)
            // Check if all previous lessons are completed
            const previousLessonsCompleted = lessonsWithAssignments
              .slice(0, index)
              .every((prevLesson) => prevLesson.userProgress.some((p) => p.isCompleted))
            const allPreviousCompleted = index === 0 || previousLessonsCompleted

            // Determine submission status
            let submissionStatus: SubmissionStatus
            if (submission) {
              // If already submitted, use submission status
              submissionStatus = submission.status
            } else if (allPreviousCompleted && lessonCompleted) {
              // If all previous lessons + this lesson completed but not submitted
              submissionStatus = SubmissionStatus.NOT_SUBMITTED
            } else {
              // If not all prerequisites are completed yet
              submissionStatus = SubmissionStatus.NOT_ASSIGNED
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
