"use server"

import { GetCourseDetailSchema } from "@/app/(dashboard)/data/schema/course-detail.schema"
import { ProgressService } from "@/app/hooks/services/progress.service"
import { ARRAY_LENGTH, AUTH_ERRORS } from "@/lib/constants"
import { assertOwnership, assertResourceExists } from "@/lib/helpers/authorization.helper"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(GetCourseDetailSchema),
  resolver.authorize(UserRole.STUDENT),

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
    assertResourceExists(enrollment, AUTH_ERRORS.NOT_ENROLLED)
    assertOwnership(enrollment?.studentId, userId)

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
                  where: { studentId: userId },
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

    assertResourceExists(course, AUTH_ERRORS.COURSE_NOT_FOUND)

    const lockStatusMap = ProgressService.computeLockStatus(course.modules)

    // Add isLocked to each lesson
    const modulesWithLock = course.modules.map((module) => ({
      ...module,
      lessons: module.lessons.map((lesson) => ({
        ...lesson,
        isLocked: lockStatusMap.get(lesson.id)?.isLocked ?? false,
      })),
    }))

    // 5. Calculate Progress
    const allLessons = course.modules.flatMap((m) => m.lessons)
    const completedLessons = allLessons.filter((l) => l.userProgress?.[0]?.isCompleted)
    const progress =
      allLessons.length > ARRAY_LENGTH.HAS_ITEMS
        ? Math.round((completedLessons.length / allLessons.length) * 100)
        : ARRAY_LENGTH.EMPTY

    return {
      ...course,
      modules: modulesWithLock,
      enrollment: {
        progress,
        lastActiveAt: enrollment.lastActiveAt,
        completedAt: enrollment.completedAt,
      },
    }
  }
)
