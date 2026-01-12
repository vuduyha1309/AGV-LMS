"use server"

import { GetCourseDetailSchema } from "@/app/(dashboard)/data/schema/course-detail.schema"
import { CourseWithFullDetail } from "@/lib/types/prisma.types"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(
  resolver.zod(GetCourseDetailSchema),
  resolver.authorize(),

  async (input, ctx): Promise<CourseWithFullDetail | null> => {
    const { courseId } = input
    const userId = ctx.session.userId

    const course = await db.course.findUnique({
      where: { id: courseId },
      include: {
        teacher: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
        modules: {
          orderBy: { position: "asc" },
          include: {
            lessons: {
              orderBy: { position: "asc" },
              include: {
                userProgress: {
                  where: { studentId: userId ?? undefined },
                  select: { isCompleted: true },
                },
              },
            },
          },
        },
        _count: {
          select: {
            enrollments: true,
            modules: true,
          },
        },
      },
    })

    return course
  }
)
