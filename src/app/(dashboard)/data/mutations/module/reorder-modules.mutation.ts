"use server"

import { ReorderModulesSchema } from "@/app/(dashboard)/data/schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

/**
 * Reorder modules within a course (drag-drop support).
 * Updates position based on the order of moduleIds array.
 */
export default resolver.pipe(
  resolver.zod(ReorderModulesSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const teacherId = ctx.session.userId

    if (!teacherId) {
      throw new Error("Unauthorized")
    }

    const { courseId, moduleIds } = input

    // Verify course ownership
    const course = await db.course.findUnique({
      where: { id: courseId, teacherId },
      select: { id: true },
    })

    if (!course) {
      throw new Error("Không tìm thấy khóa học hoặc bạn không có quyền chỉnh sửa")
    }

    // Batch update positions
    await db.$transaction(
      moduleIds.map((moduleId, index) =>
        db.module.update({
          where: { id: moduleId },
          data: { position: index },
        })
      )
    )

    // Return updated modules
    const modules = await db.module.findMany({
      where: { courseId },
      orderBy: { position: "asc" },
      select: {
        id: true,
        title: true,
        position: true,
      },
    })

    return modules
  }
)
