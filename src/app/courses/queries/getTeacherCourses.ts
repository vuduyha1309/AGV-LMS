import { paginate } from "blitz"
import { resolver } from "@blitzjs/rpc"
import db, { Prisma } from "db"
import { z } from "zod"

const GetTeacherCourses = z.object({
  limit: z.number().default(20),
  skip: z.number().default(0),
  search: z.string().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
})

export default resolver.pipe(
  resolver.zod(GetTeacherCourses),
  resolver.authorize(),
  async ({ limit, skip, search, status }, ctx) => {
    const teacherId = ctx.session.userId

    const where: Prisma.CourseWhereInput = {
      teacherId: teacherId,
      ...(search && {
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ],
      }),
      ...(status && { status }),
    }

    return await paginate({
      skip,
      take: limit,
      count: () => db.course.count({ where }),
      query: (paginateArgs) =>
        db.course.findMany({
          ...paginateArgs,
          where,
          orderBy: { updatedAt: "desc" },
          select: {
            id: true,
            title: true,
            description: true,
            imageUrl: true,
            status: true,
            updatedAt: true,
            _count: {
              select: { enrollments: true, modules: true },
            },
          },
        }),
    })
  }
)
