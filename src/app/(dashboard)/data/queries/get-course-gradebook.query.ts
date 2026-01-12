import { GetCourseGradebookSchema } from "@/app/(dashboard)/data/schema"
import { calculateGradebookStats } from "@/app/hooks/services/grading.service"
import { resolver } from "@blitzjs/rpc"
import db, { LessonType } from "db"

export default resolver.pipe(
  resolver.zod(GetCourseGradebookSchema),
  async ({ courseId, search }) => {
    // Count total students enrolled in the course
    const totalStudents = await db.enrollment.count({
      where: { courseId },
    })

    // Fetch lessons with assignments and their submissions
    const lessons = await db.lesson.findMany({
      where: {
        module: { courseId },
        assignmentId: { not: null },
        type: { in: [LessonType.QUIZ, LessonType.ASSIGNMENT] },
        ...(search && {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { assignment: { title: { contains: search, mode: "insensitive" } } },
          ],
        }),
      },
      include: {
        assignment: true,
        submissions: {
          select: {
            score: true,
            status: true,
          },
        },
      },
      orderBy: { position: "asc" },
    })

    const { assignments, stats } = calculateGradebookStats(lessons, totalStudents)

    return {
      assignments,
      stats,
      totalStudents,
    }
  }
)
