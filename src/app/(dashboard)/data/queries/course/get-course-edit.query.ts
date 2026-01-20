"use server"

// import { CourseWithFullDetail } from "@/lib/types/prisma.types"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"
import { z } from "zod"

const GetCourseEditSchema = z.object({
  courseId: z.string(),
})

export default resolver.pipe(
  resolver.zod(GetCourseEditSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ courseId }, ctx) => {
    const userId = ctx.session.userId

    const course = await db.course.findUnique({
      where: {
        id: courseId,
        teacherId: userId,
      },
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
