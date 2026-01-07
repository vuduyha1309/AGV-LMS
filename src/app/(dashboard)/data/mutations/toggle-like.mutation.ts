import { ToggleLikeSchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { resolver } from "@blitzjs/rpc"
import { Ctx } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(ToggleLikeSchema),
  resolver.authorize(),
  async ({ discussionId }, ctx: Ctx) => {
    const userId = ctx.session.userId
    if (!userId) {
      throw new Error("User không hợp lệ")
    }

    const existingLike = await db.commentLike.findUnique({
      where: {
        userId_commentId: {
          userId,
          commentId: discussionId,
        },
      },
    })

    if (existingLike) {
      // Unlike
      await db.commentLike.delete({
        where: { id: existingLike.id },
      })
      return { liked: false }
    } else {
      // Like
      await db.commentLike.create({
        data: {
          userId,
          commentId: discussionId,
        },
      })
      return { liked: true }
    }
  }
)
