"use server"

import { Prisma } from "@prisma/client"
import { Ctx } from "blitz"
import db from "db"

type GradingSubmissionReturn = Prisma.SubmissionGetPayload<{
  select: {
    id: true
    assignmentId: true
    studentId: true
    submittedAt: true
    score: true
    feedback: true
    student: {
      select: {
        id: true
        name: true
        email: true
        image: true
      }
    }
    assignment: {
      select: {
        id: true
        title: true
        maxScore: true
        AssignmentQuestion: {
          select: {
            id: true
            assignmentId: true
            question: true
            content: true
            answer: true
          }
        }
      }
    }
    answers: {
      select: {
        id: true
        submissionId: true
        assignmentQuestionId: true
        answer: true
      }
    }
    attachments: {
      select: {
        id: true
        submissionId: true
        objectKey: true
        fileName: true
      }
    }
  }
}>

export default async function getSubmissionForGrading(
  submissionId: string,
  _ctx: Ctx
): Promise<GradingSubmissionReturn> {
  try {
    const submission = await db.submission.findUniqueOrThrow({
      where: { id: submissionId },
      select: {
        id: true,
        assignmentId: true,
        studentId: true,
        submittedAt: true,
        score: true,
        feedback: true,
        student: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
        assignment: {
          select: {
            id: true,
            title: true,
            maxScore: true,
            AssignmentQuestion: {
              select: {
                id: true,
                assignmentId: true,
                question: true,
                content: true,
                answer: true,
              },
            },
          },
        },
        answers: {
          select: {
            id: true,
            submissionId: true,
            assignmentQuestionId: true,
            answer: true,
          },
        },
        attachments: {
          select: {
            id: true,
            submissionId: true,
            objectKey: true,
            fileName: true,
          },
        },
      },
    })

    return submission
  } catch (error) {
    console.error("Error fetching submission for grading:", error)
    throw error
  }
}
