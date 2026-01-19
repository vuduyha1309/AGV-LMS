"use server"

import { AssignmentStatus, SubmissionStatus } from "@prisma/client"
import { Ctx } from "blitz"
import db from "db"

interface AssignmentQuestion {
  id: string
  question: string | null
  content: unknown
  answer: unknown
}

interface StudentSubmissionAnswer {
  questionId: string
  answer: unknown
}

interface StudentSubmission {
  id: string
  status: SubmissionStatus
  score: number | null
  feedback: string | null
  submittedAt: Date
  answers: StudentSubmissionAnswer[]
}

interface StudentAssignmentDetailReturn {
  id: string
  title: string | null
  description: string | null
  instructions: string | null
  duration: number | null
  maxScore: number
  assignmentStatus: AssignmentStatus
  courseName: string
  moduleName: string
  questions: AssignmentQuestion[]
  submission: StudentSubmission | null
}

export default async function getStudentAssignmentDetail(
  assignmentId: string,
  ctx: Ctx
): Promise<StudentAssignmentDetailReturn> {
  if (!ctx.session?.userId) {
    throw new Error("Not authenticated")
  }

  try {
    const userId = ctx.session.userId

    const assignment = await db.assignment.findUniqueOrThrow({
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
          },
        },
        submissions: {
          where: {
            studentId: userId,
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
          },
          take: 1,
          orderBy: {
            submittedAt: "desc",
          },
        },
      },
    })

    const lesson = assignment.lessons[0]
    if (!lesson || !lesson.module) {
      throw new Error("Assignment must be linked to a lesson")
    }

    return {
      id: assignment.id,
      title: assignment.title,
      description: assignment.description,
      instructions: assignment.instructions,
      duration: assignment.duration,
      maxScore: assignment.maxScore,
      assignmentStatus: assignment.assignmentStatus,
      courseName: lesson.module.course.title,
      moduleName: lesson.module.title,
      questions: assignment.AssignmentQuestion,
      submission: assignment.submissions[0]
        ? {
            id: assignment.submissions[0].id,
            status: assignment.submissions[0].status,
            score: assignment.submissions[0].score,
            feedback: assignment.submissions[0].feedback,
            submittedAt: assignment.submissions[0].submittedAt,
            answers: assignment.submissions[0].answers.map((ans) => ({
              questionId: ans.assignmentQuestionId,
              answer: ans.answer,
            })),
          }
        : null,
    }
  } catch (error) {
    console.error("Error fetching student assignment detail:", error)
    throw error
  }
}
