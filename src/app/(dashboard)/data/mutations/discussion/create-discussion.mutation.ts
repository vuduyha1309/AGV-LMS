import { CreateDiscussionSchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { assertResourceExists } from "@/lib/helpers/authorization.helper"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction } from "@prisma/client"
import { AuthorizationError, Ctx } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(CreateDiscussionSchema),
  resolver.authorize(),
  async ({ courseId, content }, ctx: Ctx) => {
    const userId = ctx.session.userId

    const modules = await db.module.findFirst({
      where: { courseId },
      orderBy: { position: "asc" },
    })

    if (!userId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }
    assertResourceExists(modules, AUTH_ERRORS.MODULE_NOT_FOUND)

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
