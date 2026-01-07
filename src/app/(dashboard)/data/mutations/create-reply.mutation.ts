import { CreateReplySchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { resolver } from "@blitzjs/rpc"
import { Ctx } from "blitz"
import db from "db"

export default resolver.pipe(
  resolver.zod(CreateReplySchema),
  resolver.authorize(),
  async ({ parentId, content }, ctx: Ctx) => {
    const userId = ctx.session.userId

    const parentComment = await db.comment.findUnique({
      where: { id: parentId },
      select: { moduleId: true },
    })

    if (!parentComment) {
      throw new Error("Discussion không tồn tại")
    }
    if (!userId) {
      throw new Error("User không hợp lệ")
    }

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

    return reply
  }
)
