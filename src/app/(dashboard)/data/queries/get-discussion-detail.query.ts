import { GetDiscussionDetailSchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { ARRAY_LENGTH } from "@/lib/constants"
import { DiscussionDetail, ReplyData } from "@/lib/types/discussion"
import { resolver } from "@blitzjs/rpc"
import { Ctx } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(GetDiscussionDetailSchema),
  async ({ discussionId }, ctx: Ctx): Promise<DiscussionDetail | null> => {
    const currentUserId = ctx.session.userId

    const discussion = await db.comment.findUnique({
      where: { id: discussionId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        _count: {
          select: {
            likes: true,
            replies: true,
          },
        },
        likes: currentUserId
          ? {
              where: { userId: currentUserId },
              select: { id: true },
            }
          : false,
        replies: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
            _count: {
              select: { likes: true },
            },
            likes: currentUserId
              ? {
                  where: { userId: currentUserId },
                  select: { id: true },
                }
              : false,
          },
          orderBy: { createdAt: "asc" },
        },
      },
    })

    if (!discussion) {
      return null
    }

    const replies: ReplyData[] = discussion.replies.map((r) => ({
      id: r.id,
      content: r.content,
      createdAt: r.createdAt,
      likeCount: r._count.likes,
      isLikedByCurrentUser: Array.isArray(r.likes) && r.likes.length > ARRAY_LENGTH.EMPTY,
      author: {
        id: r.user.id,
        name: r.user.name,
        imageUrl: r.user.image,
      },
    }))

    return {
      id: discussion.id,
      content: discussion.content,
      createdAt: discussion.createdAt,
      likeCount: discussion._count.likes,
      replyCount: discussion._count.replies,
      isLikedByCurrentUser:
        Array.isArray(discussion.likes) && discussion.likes.length > ARRAY_LENGTH.EMPTY,
      author: {
        id: discussion.user.id,
        name: discussion.user.name,
        imageUrl: discussion.user.image,
      },
      replies,
    }
  }
)
