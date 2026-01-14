"use server"

import type { Submission, User } from "@prisma/client"
import db from "db"

interface SubmissionWithStudent extends Submission {
  student: Pick<User, "id" | "name" | "email">
}

function mapSubmissionToDetail(submission: SubmissionWithStudent) {
  return {
    id: submission.id,
    studentId: submission.studentId,
    studentName: submission.student.name,
    studentEmail: submission.student.email,
    submittedAt: submission.submittedAt,
    status: submission.status,
    grade: submission.score,
    feedback: submission.feedback,
  }
}

export default async function getAssignmentDetail(assignmentId: string) {
  const assignment = await db.assignment.findUniqueOrThrow({
    where: { id: assignmentId },
    include: {
      submissions: {
        include: {
          student: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: { submittedAt: "desc" },
      },
    },
  })

  return {
    id: assignment.id,
    assignmentName: assignment.title,
    description: assignment.description,
    instructions: assignment.instructions,
    duration: assignment.duration,
    maxScore: assignment.maxScore,
    rubric: assignment.rubric,
    tags: assignment.tags,
    canSubmitLate: assignment.canSubmitLate,
    shouldRequireFileUpload: assignment.shouldRequireFileUpload,

    submissions: assignment.submissions.map(mapSubmissionToDetail),
  }
}

export type AssignmentDetail = Awaited<ReturnType<typeof getAssignmentDetail>>
