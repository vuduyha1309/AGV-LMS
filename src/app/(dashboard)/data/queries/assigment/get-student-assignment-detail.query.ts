"use server"

import {
  ASSIGNMENT_ERROR_MESSAGES,
  FIRST_ASSIGNMENT_INDEX,
} from "@/lib/constants/assignment.constants"
import { AssignmentStatus, SubmissionStatus } from "@prisma/client"
import type { JsonValue } from "@prisma/client/runtime/library"
import { Ctx } from "blitz"
import db from "db"

interface AssignmentQuestion {
  id: string
  question: string | null
  content: JsonValue
  answer: JsonValue
  order: number | null
  shouldRequireFileUpload: boolean
}

export interface StudentSubmissionAnswer {
  questionId: string
  answer: unknown
  files?: {
    id: string
    fileName: string
    objectKey: string
    fileSize?: number | null
    fileType?: string | null
  }[]
}

interface StudentSubmission {
  id: string
  status: SubmissionStatus
  score: number | null
  feedback: string | null
  submittedAt: Date
  answers: StudentSubmissionAnswer[]
}

type SubmissionWithAttachments = {
  id: string
  status: SubmissionStatus
  score: number | null
  feedback: string | null
  submittedAt: Date
  answers: { assignmentQuestionId: string; answer: unknown }[]
  attachments: {
    id: string
    fileName: string
    objectKey: string
    fileSize: number | null
    fileType: string | null
    assignmentQuestionId: string | null
  }[]
}

interface StudentAssignmentDetailReturn {
  id: string
  title: string | null
  description: string | null
  instructions: string | null
  duration: number | null
  maxScore: number
  assignmentStatus: AssignmentStatus
  shouldShuffleQuestions: boolean
  courseName: string
  moduleName: string
  tags?: string[]
  rubric?: unknown
  questions: AssignmentQuestion[]
  submission: StudentSubmission | null
  canAccess: boolean
  attachments?: Array<{
    id: string
    fileName: string
    objectKey: string
    fileSize: number | null
    fileType: string | null
  }>
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

async function fetchAssignmentWithSubmission(
  assignmentId: string,
  userId: string,
  lessonId?: string
) {
  return db.assignment.findUniqueOrThrow({
    where: { id: assignmentId },
    include: {
      lessons: {
        include: {
          module: {
            select: {
              id: true,
              title: true,
              course: {
                select: {
                  title: true,
                },
              },
            },
          },
        },
      },
      AssignmentQuestion: {
        select: {
          id: true,
          question: true,
          content: true,
          answer: true,
          order: true,
          shouldRequireFileUpload: true,
        },
      },
      attachments: {
        select: {
          id: true,
          fileName: true,
          objectKey: true,
          fileSize: true,
          fileType: true,
        },
      },
      submissions: {
        where: lessonId
          ? {
              studentId: userId,
              assignmentId: assignmentId,
              lessonId,
            }
          : {
              studentId: userId,
              assignmentId: assignmentId,
            },
        select: {
          id: true,
          status: true,
          score: true,
          feedback: true,
          submittedAt: true,
          answers: {
            select: {
              assignmentQuestionId: true,
              answer: true,
            },
          },
          attachments: {
            select: {
              id: true,
              fileName: true,
              objectKey: true,
              fileSize: true,
              fileType: true,
              assignmentQuestionId: true,
            },
          },
        },
        take: 1,
        orderBy: {
          submittedAt: "desc",
        },
      },
    },
  })
}

function buildSubmissionData(submission: SubmissionWithAttachments): StudentSubmission {
  // Map to track which questions have answers
  const answersMap = new Map(submission.answers.map((ans) => [ans.assignmentQuestionId, ans]))

  // Collect all question IDs from answers and attachments
  const allQuestionIds = new Set([
    ...submission.answers.map((ans) => ans.assignmentQuestionId),
    ...submission.attachments.map((file) => file.assignmentQuestionId).filter(Boolean),
  ])

  const answers = Array.from(allQuestionIds)
    .filter((questionId): questionId is string => questionId !== null)
    .map((questionId) => {
      const answerEntry = answersMap.get(questionId)
      const questionFiles = submission.attachments
        .filter((file) => file.assignmentQuestionId === questionId)
        .map((file) => ({
          id: file.id,
          fileName: file.fileName,
          objectKey: file.objectKey,
          fileSize: file.fileSize,
          fileType: file.fileType,
        }))

      return {
        questionId,
        answer: answerEntry?.answer ?? null,
        ...(questionFiles.length > 0 && { files: questionFiles }),
      }
    })

  return {
    id: submission.id,
    status: submission.status,
    score: submission.score,
    feedback: submission.feedback,
    submittedAt: submission.submittedAt,
    answers,
  }
}

export default async function getStudentAssignmentDetail(
  input: { assignmentId: string; lessonId?: string },
  ctx?: Ctx
): Promise<StudentAssignmentDetailReturn> {
  const resolvedCtx = ctx

  if (!resolvedCtx?.session?.userId) {
    throw new Error(ASSIGNMENT_ERROR_MESSAGES.NOT_AUTHENTICATED)
  }

  try {
    const userId = resolvedCtx.session.userId
    const assignment = await fetchAssignmentWithSubmission(
      input.assignmentId,
      userId,
      input.lessonId
    )

    const lesson = assignment.lessons[0]
    if (!lesson || !lesson.module) {
      throw new Error(ASSIGNMENT_ERROR_MESSAGES.ASSIGNMENT_NOT_LINKED_TO_LESSON)
    }

    // fetch module with all lessons to check prerequisites
    // include module data with: all lessons in the module, assignment id for each lesson (to determine current assignment position), current student's progress for each lesson
    const moduleData = await db.module.findUniqueOrThrow({
      where: { id: lesson.module.id },
      include: {
        // include all lessons in the module
        lessons: {
          include: {
            // get assignment id to identify which assignment is in this lesson
            assignment: {
              select: { id: true },
            },
            // get student's completion status for this lesson
            userProgress: {
              where: { studentId: userId },
              select: { isCompleted: true },
            },
          },
        },
      },
    })

    const lessonsWithAssignments = moduleData.lessons
      .filter((l) => l.assignment)
      .sort((a, b) => a.position - b.position)

    const assignmentIndex = lessonsWithAssignments.findIndex(
      (l) => l.assignment?.id === input.assignmentId
    )

    let canAccess = true
    if (assignmentIndex > FIRST_ASSIGNMENT_INDEX) {
      const previousLessonsCompleted = lessonsWithAssignments
        .slice(0, assignmentIndex)
        .every((prevLesson) => prevLesson.userProgress.some((p) => p.isCompleted))

      if (!previousLessonsCompleted) {
        canAccess = false
      }
    }

    return {
      id: assignment.id,
      title: assignment.title,
      description: assignment.description,
      instructions: assignment.instructions,
      duration: assignment.duration,
      maxScore: assignment.maxScore,
      assignmentStatus: assignment.assignmentStatus,
      shouldShuffleQuestions: assignment.shouldShuffleQuestions,
      courseName: lesson.module.course.title,
      moduleName: lesson.module.title,
      tags: (assignment.tags as string[]) || [],
      rubric: assignment.rubric,
      questions: assignment.shouldShuffleQuestions
        ? shuffleArray(assignment.AssignmentQuestion)
        : assignment.AssignmentQuestion,
      submission: assignment.submissions[0] ? buildSubmissionData(assignment.submissions[0]) : null,
      canAccess,
      attachments: assignment.attachments || [],
    }
  } catch (error) {
    console.error(ASSIGNMENT_ERROR_MESSAGES.ERROR_FETCHING_ASSIGNMENT_DETAIL, error)
    throw error
  }
}
