"use server"

import { ASSIGNMENT_STATUS } from "@/lib/constants"
import { AssignmentStatusType } from "@/types"
import db from "db"

interface TeacherAssignmentResult {
  id: string
  title: string
  duration: number | null
  assignmentStatus: AssignmentStatusType
}

interface AssignmentStats {
  all: number
  draft: number
  published: number
  assignments: TeacherAssignmentResult[]
}

interface GetTeacherAssignmentsParams {
  status?: AssignmentStatusType | "all"
}

export default async function getTeacherAssignments(
  params: GetTeacherAssignmentsParams
): Promise<AssignmentStats> {
  try {
    const { status } = params

    const allAssignments = await db.assignment.findMany()

    const stats = {
      all: allAssignments.length,
      draft: allAssignments.filter((a) => a.assignmentStatus === ASSIGNMENT_STATUS.DRAFT).length,
      published: allAssignments.filter((a) => a.assignmentStatus === ASSIGNMENT_STATUS.PUBLISHED)
        .length,
    }

    let filteredAssignments = allAssignments
    if (status && status !== "all") {
      filteredAssignments = allAssignments.filter((a) => a.assignmentStatus === status)
    }

    const assignmentResults = filteredAssignments.map((assignment) => ({
      id: assignment.id,
      title: assignment.title,
      duration: assignment.duration,
      assignmentStatus: assignment.assignmentStatus,
    }))

    return {
      all: stats.all,
      draft: stats.draft,
      published: stats.published,
      assignments: assignmentResults,
    }
  } catch (error) {
    console.error("Error fetching teacher assignments:", error)
    throw error
  }
}
