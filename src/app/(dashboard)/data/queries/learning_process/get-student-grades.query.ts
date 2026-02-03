import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const GetStudentGradesSchema = z.object({
  page: z.number().int().nonnegative().default(0),
  perPage: z.number().int().positive().default(8),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetStudentGradesSchema),
  async ({ page, perPage }, ctx) => {
    const userId = ctx.session.userId

    const totalCount = await db.submission.count({
      where: {
        studentId: userId,
        status: "GRADED",
      },
    })

    const submissions = await db.submission.findMany({
      where: {
        studentId: userId,
        status: "GRADED",
      },
      include: {
        assignment: {
          select: {
            title: true,
            maxScore: true,
            lessons: {
              take: 1,
              select: {
                module: {
                  select: {
                    course: {
                      select: { title: true },
                    },
                  },
                },
              },
            },
          },
        },
      },
      orderBy: { submittedAt: "desc" },
      skip: page * perPage,
      take: perPage,
    })

    const items = submissions.map((sub) => {
      const courseTitle = sub.assignment.lessons[0]?.module?.course?.title || "Khóa học chung"
      const assignmentTitle = sub.assignment.title || "Bài tập không tên"

      return {
        id: sub.id,
        title: assignmentTitle,
        courseTitle: courseTitle,
        score: sub.score || 0,
        maxScore: sub.assignment.maxScore || 10,
        submittedAt: sub.submittedAt,
      }
    })

    return {
      items,
      totalCount,
      pageCount: Math.ceil(totalCount / perPage),
      hasMore: (page + 1) * perPage < totalCount,
    }
  }
)
