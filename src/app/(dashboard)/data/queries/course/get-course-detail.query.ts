"use server"

import { GetCourseDetailSchema } from "@/app/(dashboard)/data/schema/course-detail.schema"
import { ProgressService } from "@/app/hooks/services/progress.service"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(
  resolver.zod(GetCourseDetailSchema),
  resolver.authorize(),

  async (input, ctx) => {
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

    if (!course || !userId) return course

    // Get lock status for all lessons
    const lockStatus = await ProgressService.computeLockStatus(course.modules)

    // Add isLocked to each lesson
    const modulesWithLock = course.modules.map((module) => ({
      ...module,
      lessons: module.lessons.map((lesson) => ({
        ...lesson,
        isLocked: lockStatus.get(lesson.id)?.isLocked ?? false,
      })),
    }))

    return {
      ...course,
      modules: modulesWithLock,
    }
  }
)
