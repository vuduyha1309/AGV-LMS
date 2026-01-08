import { CreateDiscussionSchema } from "@/app/(dashboard)/data/schema/discussion.schema"
import { resolver } from "@blitzjs/rpc"
import { Ctx } from "blitz"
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

    return discussion
  }
)
