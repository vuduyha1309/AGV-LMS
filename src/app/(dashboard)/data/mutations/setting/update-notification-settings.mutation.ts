import { UpdateNotificationSettingsSchema } from "@/app/(dashboard)/data/schema/notification-settings.schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(
  resolver.zod(UpdateNotificationSettingsSchema),
  resolver.authorize(),
  async (input, ctx) => {
    const userId = ctx.session.userId

    // Upsert notification settings
    const settings = await db.notificationSetting.upsert({
      where: { userId },
      create: {
        userId,
        ...input,
      },
      update: input,
    })

    return settings
  }
)
