import { UpdateCourseSchema } from "@/app/(dashboard)/data/schema"
import { syncCourseModulesAndLessons } from "@/app/hooks/services/course.service"
import { NotificationService } from "@/app/hooks/services/notification.service"
import { logActivity } from "@/lib/helpers/activity-log"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.zod(UpdateCourseSchema),
  resolver.authorize(),
  async (input, ctx) => {
    const userId = ctx.session.userId

    const { id, modules: modulesInput, ...courseData } = input

    const existingCourse = await db.course.findUnique({
      where: { id, teacherId: userId },
      select: { id: true, title: true },
    })

    if (!existingCourse) {
      throw new Error("Không tìm thấy khóa học hoặc bạn không có quyền chỉnh sửa")
    }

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
          price: courseData.price,
          isAutoEnroll: courseData.autoEnroll,
        },
      })

      await syncCourseModulesAndLessons(tx, id, modulesInput)

      return updatedCourse
    })

    // Log activity
    Promise.allSettled([
      logActivity({
        actorId: userId,
        action: LogAction.UPDATE,
        entityType: EntityType.COURSE,
        entityId: id,
        metadata: { title: result.title },
      }),
      NotificationService.notifyCourseUpdate(id, result.title, userId),
    ])

    return result
  }
)
