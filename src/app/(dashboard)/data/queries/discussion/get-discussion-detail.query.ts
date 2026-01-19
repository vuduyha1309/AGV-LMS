import { GetDiscussionDetailSchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { ARRAY_LENGTH } from "@/lib/constants"
import { DiscussionDetail, RawComment, ReplyData } from "@/lib/types/discussion.types"
import { resolver } from "@blitzjs/rpc"
import { Ctx } from "blitz"
import db from "db"

// Build recursive tree from flat list
function buildReplyTree(
  comments: RawComment[],
  parentId: string,
  currentUserId: string | null,
  depth: number
): ReplyData[] {
  return comments
    .filter((c) => c.parentId === parentId)
    .map((c) => ({
      id: c.id,
      content: c.content,
      createdAt: c.createdAt,
      likeCount: c._count.likes,
      replyCount: c._count.replies,
      isLikedByCurrentUser: Array.isArray(c.likes) && c.likes.length > ARRAY_LENGTH.EMPTY,
      depth,
      author: {
        id: c.user.id,
        name: c.user.name,
        imageUrl: c.user.image,
      },
      replies: buildReplyTree(comments, c.id, currentUserId, depth + 1),
    }))
}

export default resolver.pipe(
  resolver.zod(GetDiscussionDetailSchema),
  async ({ discussionId }, ctx: Ctx): Promise<DiscussionDetail | null> => {
    const currentUserId = ctx.session.userId

    // 1. Fetch topic to get moduleId
    const topic = await db.comment.findUnique({
      where: { id: discussionId },
      select: {
        id: true,
        content: true,
        createdAt: true,
        moduleId: true,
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
      },
    })

    if (!topic) {
      return null
    }

    // 2. Fetch ALL comments for this module (to build tree)
    const allComments = await db.comment.findMany({
      where: {
        moduleId: topic.moduleId,
        parentId: { not: null }, // Exclude topic itself
      },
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
      },
      orderBy: { createdAt: "asc" },
    })

    // 3. Build recursive tree starting from direct replies to topic
    const replies = buildReplyTree(allComments as RawComment[], discussionId, currentUserId, 1)

    return {
      id: topic.id,
      content: topic.content,
      createdAt: topic.createdAt,
      likeCount: topic._count.likes,
      replyCount: topic._count.replies,
      isLikedByCurrentUser: Array.isArray(topic.likes) && topic.likes.length > ARRAY_LENGTH.EMPTY,
      depth: 0,
      author: {
        id: topic.user.id,
        name: topic.user.name,
        imageUrl: topic.user.image,
      },
      replies,
    }
  }
)
