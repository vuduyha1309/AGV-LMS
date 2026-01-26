import { ASSIGNMENT_ERROR_MESSAGES } from "@/lib/constants"
import db from "db"

export const AssignmentService = {
  // Check for duplicate assignment in lessons within the same course
  async checkDuplicateAssignmentInCourse(
    courseId: string,
    assignmentId: string,
    excludeLessonId?: string
  ) {
    const existingAssignment = await db.lesson.findFirst({
      where: {
        module: {
          courseId,
        },
        assignmentId,
        id: excludeLessonId ? { not: excludeLessonId } : undefined,
      },
      select: { id: true },
    })

    if (existingAssignment) {
      throw new Error(ASSIGNMENT_ERROR_MESSAGES.DUPLICATE_ASSIGNMENT_IN_COURSE)
    }
  },

  // Get all assignment IDs used in lessons within a course
  async getUsedAssignmentIdsInCourse(courseId: string): Promise<string[]> {
    const lessonsInCourse = await db.lesson.findMany({
      where: {
        module: {
          courseId,
        },
        assignmentId: { not: null },
      },
      select: {
        assignmentId: true,
      },
    })

    return lessonsInCourse.map((l) => l.assignmentId).filter((id): id is string => id !== null)
  },
}
