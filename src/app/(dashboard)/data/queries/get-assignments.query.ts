"use server"

import { GetAssignmentsSchema } from "@/app/(dashboard)/data/schema"
import { ARRAY_LENGTH } from "@/lib/constants"
import { AssignmentService } from "@/lib/hooks/services/assignment.service"
import { resolver } from "@blitzjs/rpc"
import db, { AssignmentStatus } from "db"

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetAssignmentsSchema),
  async (input, ctx) => {
    const userId = ctx.session.userId
    const { excludeCourseId, includeAssignmentId } = input

    let usedAssignmentIds: string[] = []

    if (excludeCourseId) {
      usedAssignmentIds = await AssignmentService.getUsedAssignmentIdsInCourse(excludeCourseId)

      if (includeAssignmentId) {
        usedAssignmentIds = usedAssignmentIds.filter((id) => id !== includeAssignmentId)
      }
    }

    const assignments = await db.assignment.findMany({
      where: {
        createdBy: userId,
        assignmentStatus: AssignmentStatus.PUBLISHED,
        ...(usedAssignmentIds.length > ARRAY_LENGTH.EMPTY
          ? { id: { notIn: usedAssignmentIds } }
          : {}),
      },
      select: {
        id: true,
        title: true,
        duration: true,
        tags: true,
        assignmentStatus: true,
      },
      orderBy: {
        title: "asc",
      },
    })

    // Sort by first tag alphabetically, then by title
    return assignments.sort((a, b) => {
      const tagA = a.tags[0]?.toLowerCase() ?? ""
      const tagB = b.tags[0]?.toLowerCase() ?? ""
      if (tagA !== tagB) return tagA.localeCompare(tagB)
      return (a.title ?? "").localeCompare(b.title ?? "")
    })
  }
)
