import { CreateReplySchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { NotificationService } from "@/app/hooks/services/notification.service"
import { AUTH_ERRORS, NOTIFICATION_MESSAGES } from "@/lib/constants"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction } from "@prisma/client"
import { AuthorizationError, Ctx } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(CreateReplySchema),
  resolver.authorize(),
  async ({ parentId, content }, ctx: Ctx) => {
    const userId = ctx.session.userId

    if (!userId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
    }
    // Get parent comment with author info including role
    const parentComment = await db.comment.findUnique({
      where: { id: parentId },
      select: {
        moduleId: true,
        userId: true,
        user: {
          select: { role: true },
        },
        module: {
          select: {
            course: {
              select: {
                id: true,
              },
            },
          },
        },
      },
    })

    if (!parentComment) {
      throw new Error("Discussion không tồn tại")
    }

    // Create reply
    const reply = await db.comment.create({
      data: {
        content,
        userId,
        moduleId: parentComment.moduleId,
        parentId,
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

    // Notification
    NotificationService.notifyDiscussionReply({
      replierId: userId,
      replierName: reply.user.name ?? NOTIFICATION_MESSAGES.AUTHOR_UNKNOWN,
      parentId,
      parentAuthorId: parentComment.userId,
      courseId: parentComment.module.course.id,
      parentAuthorRole: parentComment.user.role,
    }).catch((err) => {
      console.error("Failed to send reply notification", err)
    })
    await db.systemActivityLog.create({
      data: {
        actorId: userId,
        action: LogAction.CREATE,
        entityType: EntityType.LESSON,
        entityId: reply.id,
        metadata: {
          type: "REPLY",
          description: "Đã trả lời một bình luận",
        },
      },
    })

    return reply
  }
)
