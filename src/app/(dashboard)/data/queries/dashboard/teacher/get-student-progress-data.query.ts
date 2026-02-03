import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const studentId = ctx.session.userId

  const [userProgress, submissions] = await Promise.all([
    db.userProgress.findMany({
      where: { studentId, isCompleted: true },
      select: {
        lessonId: true,
        completedAt: true,
        lesson: { select: { duration: true } },
      },
    }),
    db.submission.findMany({
      where: { studentId },
      select: {
        id: true,
        assignmentId: true,
        status: true,
        submittedAt: true,
        assignment: { select: { duration: true, createdAt: true } },
      },
    }),
  ])

  return { userProgress, submissions }
})
