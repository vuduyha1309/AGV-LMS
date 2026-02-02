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
      const modules = enrollment.course.modules

      modules.forEach((module, moduleIndex) => {
        // Get all lessons in this module (sorted by position)
        const allLessonsInModule = module.lessons.sort((a, b) => a.position - b.position)

        const lessonsWithAssignments = allLessonsInModule
          .filter((l) => l.assignment && l.assignmentId)
          .sort((a, b) => a.position - b.position)

        lessonsWithAssignments.forEach((lesson) => {
          if (lesson.assignment && lesson.assignmentId) {
            const submission = lesson.assignment.submissions.find((s) => s.lessonId === lesson.id)
            const isCompleted = canAccessAssignment(
              lesson,
              allLessonsInModule,
              moduleIndex,
              modules
            )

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

interface LessonWithProgress {
  id: string
  position: number
  assignmentId: string | null
  assignment: {
    id: string
    title: string | null
    duration: number | null
    assignmentStatus: AssignmentStatus
    submissions: {
      lessonId: string | null
      status: SubmissionStatus
      submittedAt: Date
      score: number | null
    }[]
  } | null
  userProgress: { isCompleted: boolean }[]
}

interface ModuleWithLessons {
  id: string
  title: string
  lessons: LessonWithProgress[]
}

function canAccessAssignment(
  lesson: LessonWithProgress,
  allLessonsInModule: LessonWithProgress[],
  moduleIndex: number,
  modules: ModuleWithLessons[]
): boolean {
  // Find current lesson index in ALL lessons
  const currentLessonIndexInModule = allLessonsInModule.findIndex((l) => l.id === lesson.id)

  // Check if all previous lessons in current module are completed
  const isPreviousLessonCompleted =
    currentLessonIndexInModule === 0 ||
    allLessonsInModule
      .slice(0, currentLessonIndexInModule)
      .every((prev) => prev.userProgress.some((p) => p.isCompleted))

  // Check if all modules before current module are fully completed
  const isModuleAccessible =
    moduleIndex === 0 ||
    modules.slice(0, moduleIndex).every((prevModule) => {
      const prevModuleLessons = prevModule.lessons
      return (
        prevModuleLessons.length === 0 ||
        prevModuleLessons.every((l) => l.userProgress.some((p) => p.isCompleted))
      )
    })

  return isPreviousLessonCompleted && isModuleAccessible
}
