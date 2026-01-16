import { CreateDiscussionSchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { resolver } from "@blitzjs/rpc"
import { Ctx } from "blitz"
import db from "db"
import { LogAction, EntityType } from "@prisma/client"

export default resolver.pipe(
  resolver.zod(CreateDiscussionSchema),
  resolver.authorize(),
  async ({ courseId, content }, ctx: Ctx) => {
    const userId = ctx.session.userId

    const modules = await db.module.findFirst({
      where: { courseId },
      orderBy: { position: "asc" },
    })

    if (!modules) {
      throw new Error("Khóa học không hợp lệ")
    }
    if (!userId) {
      throw new Error("User không hợp lệ")
    }

    const discussion = await db.comment.create({
      data: {
        content,
        userId,
        moduleId: modules.id,
        parentId: null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    })
    await db.systemActivityLog.create({
      data: {
        actorId: userId,
        action: LogAction.CREATE,
        entityType: EntityType.LESSON,
        entityId: discussion.id,
        metadata: {
          type: "DISCUSSION",
          contentSnippet: content.substring(0, 50),
          description: "Đã tạo một chủ đề thảo luận mới",
        },
      },
    })

    return discussion
  }
)
