import { EntityType, LogAction, Prisma } from "@prisma/client"
import db from "db"

export interface LogActivityParams {
  actorId: string | null
  action: LogAction
  entityType: EntityType
  entityId?: string | null
  metadata?: Prisma.InputJsonValue
}

export async function logActivity(params: LogActivityParams): Promise<void> {
  await db.systemActivityLog.create({
    data: {
      actorId: params.actorId,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId ?? null,
      metadata: params.metadata ?? undefined,
    },
  })
}
