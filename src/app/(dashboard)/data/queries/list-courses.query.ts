"use server"
import {
  CourseWithCounts,
  GetCoursesSchema,
} from "@/app/(dashboard)/data/schema/get-courses.schema"
import { resolver } from "@blitzjs/rpc"
import { Prisma } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.zod(GetCoursesSchema),
  // resolver.authorize(),

  async (input) => {
    // const userId = ctx.session.userId
    const { search, status } = input

    const where: Prisma.CourseWhereInput = {
      // teacherId: userId,
    }

    if (search && search.trim().length > 0) {
      where.title = {
        contains: search.trim(),
        mode: "insensitive",
      }
    }

    if (status) {
      where.status = status
    }

    const courses = await db.course.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: {
            enrollments: true,
            modules: true,
          },
        },
        modules: {
          include: {
            _count: {
              select: {
                lessons: true,
              },
            },
          },
        },
      },
    })

    const coursesWithCounts: CourseWithCounts[] = courses.map((course) => {
      const lessonCount = course.modules.reduce((total, module) => total + module._count.lessons, 0)

      return {
        ...course,
        lessonCount,
      }
    })

    return coursesWithCounts
  }
)
