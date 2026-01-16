import { GetCourseDiscussionsSchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { DiscussionSummary } from "@/lib/types/discussion.types"
import { CommentWithUser } from "@/lib/types/prisma.types"
import { resolver } from "@blitzjs/rpc"
import db from "db"

function toDiscussionSummary(d: CommentWithUser): DiscussionSummary {
  return {
    id: d.id,
    content: d.content,
    createdAt: d.createdAt,
    likeCount: d._count.likes,
    replyCount: d._count.replies,
    author: {
      id: d.user.id,
      name: d.user.name,
      imageUrl: d.user.image,
    },
  }
}

export default resolver.pipe(
  resolver.zod(GetCourseDiscussionsSchema),
  async ({ courseId }): Promise<DiscussionSummary[]> => {
    const discussions = await db.comment.findMany({
      where: {
        module: { courseId: courseId },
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
        _count: {
          select: {
            likes: true,
            replies: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return discussions.map(toDiscussionSummary)
  }
)
