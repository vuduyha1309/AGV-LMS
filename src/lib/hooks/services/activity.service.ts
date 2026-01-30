import db from "db"

export const ActivityService = {
  async getActivitiesByUser(userId: string, skip: number, take: number) {
    const [items, totalCount] = await db.$transaction([
      db.systemActivityLog.findMany({
        where: { actorId: userId },
        orderBy: { createdAt: "desc" },
        take,
        skip,
        select: {
          id: true,
          action: true,
          entityType: true,
          entityId: true,
          createdAt: true,
          metadata: true,
        },
      }),
      db.systemActivityLog.count({
        where: { actorId: userId },
      }),
    ])

    return { items, totalCount }
  },
}
