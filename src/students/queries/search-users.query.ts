import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"
import { UserRole } from "@prisma/client"

const SearchUserSchema = z.object({
  query: z.string(),
})

export default resolver.pipe(
  resolver.authorize([UserRole.TEACHER, UserRole.ADMIN]),
  resolver.zod(SearchUserSchema),
  async ({ query }) => {
    if (!query || query.trim().length < 2) return []

    const users = await db.user.findMany({
      where: {
        role: UserRole.STUDENT,
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { email: { contains: query, mode: "insensitive" } },
        ],
      },
      take: 5,
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
      },
    })

    return users
  }
)
