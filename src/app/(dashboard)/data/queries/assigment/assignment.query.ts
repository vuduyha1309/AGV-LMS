"use server"

import getCurrentUser from "@/app/(dashboard)/data/queries/users/get-current-user.query"
import { AUTH_ERRORS } from "@/lib/constants"
import { AssignmentStatusType } from "@/types"
import { AssignmentStatus, UserRole } from "@prisma/client"
import { Ctx } from "blitz"
import db from "db"

interface TeacherAssignmentResult {
  id: string
  title: string | null
  duration: number | null
  assignmentStatus: AssignmentStatus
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
  params: GetTeacherAssignmentsParams,
  ctx: Ctx
): Promise<AssignmentStats> {
  if (!ctx.session?.userId) {
    throw new Error(AUTH_ERRORS.NOT_AUTHORIZED)
  }

  try {
    const { status } = params
    const userId = ctx.session.userId

    const user = await getCurrentUser(null, ctx)

    if (user?.role !== UserRole.TEACHER) {
      throw new Error(AUTH_ERRORS.NOT_AUTHORIZED)
    }

    const allAssignments = await db.assignment.findMany({
      where: {
        createdBy: userId,
        assignmentStatus: {},
      },
    })

    const stats = {
      all: allAssignments.length,
      draft: allAssignments.filter((a) => a.assignmentStatus === AssignmentStatus.DRAFT).length,
      published: allAssignments.filter((a) => a.assignmentStatus === AssignmentStatus.PUBLISHED)
        .length,
    }

    let filteredAssignments = allAssignments
    if (status && status !== "all") {
      filteredAssignments = allAssignments.filter((a) => a.assignmentStatus === status)
    }

    filteredAssignments = filteredAssignments.sort((a, b) => {
      const titleA = a.title || ""
      const titleB = b.title || ""
      return titleA.localeCompare(titleB)
    })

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
