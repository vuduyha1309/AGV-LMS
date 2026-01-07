"use server"

import db from "db"

export default async function getAssignmentDetail(assignmentId: string) {
  const assignment = await db.assignment.findUniqueOrThrow({
    where: { id: assignmentId },
    include: {
      course: {
        select: {
          id: true,
          title: true,
          _count: {
            select: { enrollments: true },
          },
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

  return {
    id: assignment.id,
    assignmentName: assignment.title,
    description: assignment.description,
    instructions: assignment.instructions,
    deadline: assignment.deadline,
    maxScore: assignment.maxScore,
    assignmentType: assignment.assignmentType,

    courseId: assignment.course.id,
    courseName: assignment.course.title,
    totalEnrolledStudents: assignment.course._count.enrollments,

    submissions: assignment.submissions.map((submission) => ({
      id: submission.id,
      studentId: submission.studentId,
      studentName: submission.student.name,
      studentEmail: submission.student.email,
      submittedAt: submission.submittedAt,
      status: submission.status,
      grade: submission.score,
      feedback: submission.feedback,
      content: submission.content,
    })),
  }
}

export type AssignmentDetail = Awaited<ReturnType<typeof getAssignmentDetail>>
