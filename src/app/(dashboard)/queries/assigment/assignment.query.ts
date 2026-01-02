"use server"

import { AssignmentType } from "@/lib/types/assignment"
import { Assignment, Course } from "@prisma/client"
import db from "db"

interface TeacherAssignmentResult {
  id: string
  title: string
  courseName: string
  deadline: Date | null
  courseId: string
  assignmentType: AssignmentType
}

interface AssignmentStats {
  all: number
  pending: number
  underReview: number
  assignments: TeacherAssignmentResult[]
}

interface GetTeacherAssignmentsParams {
  teacherId: string
  status?: AssignmentType | "all"
}

export default async function getTeacherAssignments(
  params: GetTeacherAssignmentsParams
): Promise<AssignmentStats> {
  try {
    const { teacherId, status } = params

    const allAssignments = (await db.assignment.findMany({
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
    })) as unknown as (Assignment & { course: Course } & { assignmentType: AssignmentType })[]

    const stats = {
      all: allAssignments.length,
      pending: allAssignments.filter((a) => a.assignmentType === "PENDING").length,
      underReview: allAssignments.filter((a) => a.assignmentType === "UNDER_REVIEW").length,
    }

    let filteredAssignments = allAssignments
    if (status && status !== "all") {
      filteredAssignments = allAssignments.filter((a) => a.assignmentType === status)
    }

    const assignmentResults = filteredAssignments.map((assignment) => ({
      id: assignment.id,
      title: assignment.title,
      courseName: assignment.course.title,
      deadline: assignment.deadline,
      courseId: assignment.course.id,
      assignmentType: assignment.assignmentType,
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
