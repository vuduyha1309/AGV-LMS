"use server"

import { CourseWithCounts, GetCoursesSchema } from "@/app/(dashboard)/data/schema"
import { ARRAY_LENGTH } from "@/lib/constants"
import { resolver } from "@blitzjs/rpc"
import { Prisma, UserRole } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.zod(GetCoursesSchema),
  resolver.authorize(UserRole.TEACHER),

  async (input, ctx) => {
    const userId = ctx.session.userId
    const { search, status } = input

    const where: Prisma.CourseWhereInput = {
      teacherId: userId,
    }

    if (search && search.trim().length > ARRAY_LENGTH.HAS_ITEMS) {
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
