"use server"

import type { AssignmentQuestion, Submission, User } from "@prisma/client"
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

export default async function getAssignmentDetail(assignmentId: string) {
  const assignment = await db.assignment.findUniqueOrThrow({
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

  // get count of unique courses this assignment belongs to
  const uniqueCourseCount = getEnrolledStudentsCountForAssignment(assignment.lessons)
  // 👉 Normalize về luôn là mảng để TypeScript yên tâm
  const assignmentQuestions: AssignmentQuestion[] = Array.isArray(assignment.AssignmentQuestion)
    ? assignment.AssignmentQuestion
    : []

  // if assignment is linked to at least one course, count total enrolled students
  let totalEnrolledStudents = 0
  if (uniqueCourseCount > 0) {
    // extract unique courseIds from all lessons of this assignment
    // assignment can be in multiple lessons across different courses
    const assignmentCourseIds = assignment.lessons
      .map((lesson) => lesson.module?.courseId)
      .filter((id): id is string => Boolean(id))

    // remove duplicate courseIds to get unique courses only
    const uniqueCourseIds = Array.from(new Set(assignmentCourseIds))

    // count all students enrolled in any course containing this assignment
    totalEnrolledStudents = await db.enrollment.count({
      where: {
        courseId: {
          in: uniqueCourseIds,
        },
      },
    })
  }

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
    totalEnrolledStudents,
    submissions: assignment.submissions.map(mapSubmissionToDetail),
    questions: assignmentQuestions.map((q) => ({
      id: q.id,
      question: q.question,
      content: q.content,
      answer: q.answer,
    })),
  }
}

export type AssignmentDetail = Awaited<ReturnType<typeof getAssignmentDetail>>
