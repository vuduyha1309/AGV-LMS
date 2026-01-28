import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const GetStudentActivitySchema = z.object({
  studentId: z.string(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetStudentActivitySchema),
  async ({ studentId }) => {
    return await db.systemActivityLog.findMany({
      where: { actorId: studentId },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        action: true,
        entityType: true,
        entityId: true,
        createdAt: true,
        metadata: true,
      },
    })
  }
)
