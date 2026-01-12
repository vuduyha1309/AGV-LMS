"use server"

import { GetCourseDetailSchema } from "@/app/(dashboard)/data/schema/course-detail.schema"
import { ARRAY_LENGTH } from "@/lib/constants"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(
  resolver.zod(GetCourseDetailSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const { courseId } = input
    const userId = ctx.session.userId

    // First verify student is enrolled
    const enrollment = await db.enrollment.findFirst({
      where: {
        courseId,
        studentId: userId,
      },
    })

    if (!enrollment) {
      throw new Error("You are not enrolled in this course")
    }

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

    if (!course) {
      throw new Error("Course not found")
    }

    // Calculate progress
    const allLessons = course.modules.flatMap((m) => m.lessons)
    const completedLessons = allLessons.filter((l) => l.userProgress?.[0]?.isCompleted)
    const progress =
      allLessons.length > ARRAY_LENGTH.HAS_ITEMS
        ? Math.round((completedLessons.length / allLessons.length) * 100)
        : ARRAY_LENGTH.EMPTY

    return {
      ...course,
      enrollment: {
        progress,
        lastActiveAt: enrollment.lastActiveAt,
        completedAt: enrollment.completedAt,
      },
    }
  }
)
