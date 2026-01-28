import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const studentId = ctx.session.userId

  const student = await db.user.findUnique({
    where: { id: studentId },
    select: { name: true },
  })

  return student
})
