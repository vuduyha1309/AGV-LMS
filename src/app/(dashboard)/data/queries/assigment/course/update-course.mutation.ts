"use server"

import { UpdateCourseSchema } from "@/app/(dashboard)/data/schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { syncCourseModulesAndLessons } from "@/lib/hooks/services/course.service"
import { NotificationService } from "@/lib/hooks/services/notification.service"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction, UserRole } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.zod(UpdateCourseSchema),
  resolver.authorize(UserRole.TEACHER),
  async (input, ctx) => {
    const userId = ctx.session.userId

    const { id, modules: modulesInput, ...courseData } = input

    const existingCourse = await db.course.findUnique({
      where: { id, teacherId: userId },
      select: { id: true, title: true },
    })

    assertResourceExists(existingCourse, AUTH_ERRORS.COURSE_NOT_FOUND)

    const result = await db.$transaction(async (tx) => {
      const updatedCourse = await tx.course.update({
        where: { id },
        data: {
          title: courseData.title,
          description: courseData.description,
          categoryType: courseData.categoryType,
          level: courseData.level,
          status: courseData.status,
          imageUrl: courseData.imageUrl,
          maxStudents: courseData.maxStudents,
        },
      })

      await syncCourseModulesAndLessons(tx, id, modulesInput)

      return updatedCourse
    })

    // Non-blocking side effects
    void Promise.allSettled([
      logActivity({
        actorId: userId,
        action: LogAction.UPDATE,
        entityType: EntityType.COURSE,
        entityId: id,
        metadata: { title: result.title, description: `Đã cập nhật khóa học: ${result.title}` },
      }),
      NotificationService.notifyCourseUpdate(id, result.title, userId),
    ]).catch((err) => {
      console.error("Failed to execute side effects:", err)
    })

    return result
  }
)
