import { CreateReplySchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { NOTIFICATION_MESSAGES, TEACHER_ROUTES } from "@/lib/constants"
import { resolver } from "@blitzjs/rpc"
import { NotificationType } from "@prisma/client"
import { Ctx } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(CreateReplySchema),
  resolver.authorize(),
  async ({ parentId, content }, ctx: Ctx) => {
    const userId = ctx.session.userId

    // Get parent comment with author info
    const parentComment = await db.comment.findUnique({
      where: { id: parentId },
      select: {
        moduleId: true,
        userId: true,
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
    if (!userId) {
      throw new Error("User không hợp lệ")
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
    const parentAuthorId = parentComment.userId
    const isReplierDifferent = userId === parentAuthorId

    if (isReplierDifferent) {
      // Check notification setting
      const notificationSetting = await db.notificationSetting.findUnique({
        where: { userId: parentAuthorId },
        select: { discussionReplies: true },
      })

      // Default to true if no setting exists
      const shouldNotify = notificationSetting?.discussionReplies ?? true

      if (shouldNotify) {
        const replierName = reply.user.name ?? NOTIFICATION_MESSAGES.AUTHOR_UNKNOWN
        const courseId = parentComment.module.course.id

        await db.notification.create({
          data: {
            userId: parentAuthorId,
            senderId: userId,
            courseId,
            type: NotificationType.DISCUSSION_REPLY,
            title: NOTIFICATION_MESSAGES.DISCUSSION_REPLY_TITLE,
            message: NOTIFICATION_MESSAGES.DISCUSSION_REPLY_MESSAGE(replierName),
            linkUrl: TEACHER_ROUTES.COURSES.DISCUSSION(courseId, parentId),
          },
        })
      }
    }

    return reply
  }
)
