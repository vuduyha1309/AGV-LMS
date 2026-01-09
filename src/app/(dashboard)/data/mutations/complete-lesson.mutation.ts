"use server"
import { CompleteLessonSchema } from "@/app/(dashboard)/data/schema/lesson-viewer.schema"
import { resolver } from "@blitzjs/rpc"
import { Ctx } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(CompleteLessonSchema),
  resolver.authorize(),
  async ({ lessonId }, ctx: Ctx) => {
    const userId = ctx.session.userId

    if (!userId) {
      throw new Error("User không hợp lệ")
    }

    // Check if progress already exists
    const existingProgress = await db.userProgress.findUnique({
      where: {
        studentId_lessonId: {
          studentId: userId,
          lessonId,
        },
      },
    })

    if (existingProgress?.isCompleted) {
      return existingProgress
    }

    // Create or update progress
    const progress = await db.userProgress.upsert({
      where: {
        studentId_lessonId: {
          studentId: userId,
          lessonId,
        },
      },
      update: {
        isCompleted: true,
        completedAt: new Date(),
      },
      create: {
        studentId: userId,
        lessonId,
        isCompleted: true,
        completedAt: new Date(),
      },
    })

    return progress
  }
)
