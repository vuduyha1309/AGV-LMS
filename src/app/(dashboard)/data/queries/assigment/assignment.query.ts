"use server"

import { ASSIGNMENT_STATUS } from "@/lib/constants"
import { AssignmentStatusType } from "@/types"
import db from "db"

interface TeacherAssignmentResult {
  id: string
  title: string
  courseName: string
  deadline: Date | null
  courseId: string
  assignmentStatus: AssignmentStatusType
}

interface AssignmentStats {
  all: number
  pending: number
  underReview: number
  assignments: TeacherAssignmentResult[]
}

interface GetTeacherAssignmentsParams {
  teacherId: string
  status?: AssignmentStatusType | "all"
}

export default async function getTeacherAssignments(
  params: GetTeacherAssignmentsParams
): Promise<AssignmentStats> {
  try {
    const { teacherId, status } = params

    const allAssignments = await db.assignment.findMany({
      where: {
        course: {
          teacherId,
        },
      },
      include: {
        course: true,
      },
      orderBy: {
        deadline: "desc",
      },
    })

    const stats = {
      all: allAssignments.length,
      pending: allAssignments.filter((a) => a.assignmentStatus === ASSIGNMENT_STATUS.PENDING)
        .length,
      underReview: allAssignments.filter(
        (a) => a.assignmentStatus === ASSIGNMENT_STATUS.UNDER_REVIEW
      ).length,
    }

    let filteredAssignments = allAssignments
    if (status && status !== "all") {
      filteredAssignments = allAssignments.filter((a) => a.assignmentStatus === status)
    }

    const assignmentResults = filteredAssignments.map((assignment) => ({
      id: assignment.id,
      title: assignment.title,
      courseName: assignment.course.title,
      deadline: assignment.deadline,
      courseId: assignment.course.id,
      assignmentStatus: assignment.assignmentStatus,
    }))

    return {
      all: stats.all,
      pending: stats.pending,
      underReview: stats.underReview,
      assignments: assignmentResults,
    }
  } catch (error) {
    console.error("Error fetching teacher assignments:", error)
    throw error
  }
}
