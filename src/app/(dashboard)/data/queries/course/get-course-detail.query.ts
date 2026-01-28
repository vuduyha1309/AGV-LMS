"use server"

import { GetCourseDetailSchema } from "@/app/(dashboard)/data/schema/course-detail.schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertOwnership, assertResourceExists } from "@/lib/helpers/authorization.helper"
import { ProgressService } from "@/lib/hooks/services/progress.service"
import { resolver } from "@blitzjs/rpc"
import { AuthorizationError } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(GetCourseDetailSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const { courseId } = input
    const userId = ctx.session.userId

    if (!userId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }

    const [ownedCourse, course] = await Promise.all([
      db.course.findFirst({
        where: { id: courseId, teacherId: userId },
        select: { id: true, teacherId: true },
      }),
      db.course.findUnique({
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
      }),
    ])

    assertResourceExists(ownedCourse, AUTH_ERRORS.COURSE_NOT_FOUND)
    assertOwnership(ownedCourse?.teacherId, userId)

    if (!course) return null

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
