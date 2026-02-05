"use server"

import getCurrentUser from "@/app/(dashboard)/data/queries/users/queries/getCurrentUser"
import { AUTH_ERRORS } from "@/lib/constants/authorization.constants"
import { assertOwnership, assertResourceExists } from "@/lib/helpers/authorization.helper"
import { resolver } from "@blitzjs/rpc"
import type { AssignmentQuestion, Submission, User } from "@prisma/client"
import { Ctx } from "blitz"
import db from "db"

interface SubmissionWithStudent extends Submission {
  student: Pick<User, "id" | "name" | "email">
}

function getEnrolledStudentsCountForAssignment(
  lessons: Array<{ module?: { courseId: string } | null }>
): number {
  // extract all courseIds from lessons
  const courseIds = lessons
    .map((lesson) => lesson.module?.courseId)
    .filter((id): id is string => Boolean(id))

  // remove duplicate courseIds
  const uniqueCourseIds = Array.from(new Set(courseIds))

  // count total students enrolled in all courses
  return uniqueCourseIds.length > 0 ? uniqueCourseIds.length : 0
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

const getAssignmentDetail = resolver.pipe(async (assignmentId: string, ctx: Ctx) => {
  const currentUser = await getCurrentUser(null, ctx)

  if (!currentUser?.id) {
    throw new Error(AUTH_ERRORS.NOT_LOGGED_IN)
  }

  const assignment = await db.assignment.findUnique({
    where: { id: assignmentId },
  })

  assertResourceExists(assignment, AUTH_ERRORS.COURSE_NOT_FOUND)
  assertOwnership(assignment.createdBy, currentUser.id, AUTH_ERRORS.NOT_AUTHORIZED)

  const fullAssignment = await db.assignment.findUniqueOrThrow({
    where: { id: assignmentId },
    include: {
      lessons: {
        include: {
          module: {
            select: {
              courseId: true,
            },
          },
        },
      },
      AssignmentQuestion: {
        include: {},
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

  const uniqueCourseCount = getEnrolledStudentsCountForAssignment(fullAssignment.lessons)
  const assignmentQuestions: AssignmentQuestion[] = Array.isArray(fullAssignment.AssignmentQuestion)
    ? fullAssignment.AssignmentQuestion
    : []

  // if assignment is linked to at least one course, count total enrolled students
  let totalEnrolledStudents = 0
  if (uniqueCourseCount > 0) {
    // extract unique courseIds from all lessons of this assignment
    // assignment can be in multiple lessons across different courses
    const assignmentCourseIds = fullAssignment.lessons
      .map((lesson) => lesson.module?.courseId)
      .filter((id): id is string => Boolean(id))

    // remove duplicate courseIds to get unique courses only
    const uniqueCourseIds = Array.from(new Set(assignmentCourseIds))

    totalEnrolledStudents = await db.enrollment.count({
      where: {
        courseId: {
          in: uniqueCourseIds,
        },
      },
    })
  }

  return {
    id: fullAssignment.id,
    assignmentName: fullAssignment.title,
    description: fullAssignment.description,
    instructions: fullAssignment.instructions,
    duration: fullAssignment.duration,
    maxScore: fullAssignment.maxScore,
    assignmentStatus: fullAssignment.assignmentStatus,
    rubric: fullAssignment.rubric,
    tags: fullAssignment.tags,
    canSubmitLate: fullAssignment.canSubmitLate,
    shouldShuffleQuestions: fullAssignment.shouldShuffleQuestions,
    totalEnrolledStudents,
    attachments: fullAssignment.attachments,
    submissions: fullAssignment.submissions.map(mapSubmissionToDetail),
    questions: assignmentQuestions.map((q) => ({
      id: q.id,
      question: q.question,
      content: q.content,
      answer: q.answer,
      order: q.order,
      shouldRequireFileUpload: q.shouldRequireFileUpload,
    })),
  }
})

export default getAssignmentDetail

export type AssignmentDetail = Awaited<ReturnType<typeof getAssignmentDetail>>
