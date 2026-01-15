import { UpdateProfileSchema } from "@/app/(dashboard)/data/schema/settings.schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(
  resolver.zod(UpdateProfileSchema),
  resolver.authorize(),
  async (input, ctx) => {
    const userId = ctx.session.userId

    const updatedUser = await db.user.update({
      where: { id: userId },
      data: {
        name: input.name,
        bio: input.bio,
        timezone: input.timezone,
        language: input.language,
        ...(input.image !== undefined && { image: input.image || null }),
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        bio: true,
        timezone: true,
        language: true,
      },
    })

    return updatedUser
  }
)
