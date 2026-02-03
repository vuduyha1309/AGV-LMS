import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const teacherId = ctx.session.userId

  const [courses, enrollments, submissions] = await Promise.all([
    // 1. Courses
    db.course.findMany({
      where: { teacherId },
      select: { id: true, createdAt: true },
    }),

    // 2. Enrollments
    db.enrollment.findMany({
      where: { course: { teacherId } },
      select: { id: true, enrollmentDate: true, studentId: true },
    }),

    // 3. Submissions
    db.submission.findMany({
      where: {
        assignment: {
          lessons: {
            some: {
              module: {
                course: { teacherId: teacherId },
              },
            },
          },
        },
      },
      select: {
        id: true,
        status: true,
        score: true,
        gradedAt: true,
        submittedAt: true,
        assignment: {
          select: { maxScore: true },
        },
      },
    }),
  ])

  return { courses, enrollments, submissions }
})
