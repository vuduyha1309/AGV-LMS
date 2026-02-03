import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const userId = ctx.session.userId

  const user = await db.user.findUnique({
    where: { id: userId },
    select: { name: true },
  })

  return { name: user?.name || "Giáo viên" }
})
