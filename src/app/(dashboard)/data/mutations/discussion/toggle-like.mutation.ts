import { ToggleLikeSchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { AUTH_ERRORS } from "@/lib/constants"
import { resolver } from "@blitzjs/rpc"
import { AuthorizationError, Ctx } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(ToggleLikeSchema),
  resolver.authorize(),
  async ({ discussionId }, ctx: Ctx) => {
    const userId = ctx.session.userId

    if (!userId) {
      throw new AuthorizationError(AUTH_ERRORS.NOT_LOGGED_IN)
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
