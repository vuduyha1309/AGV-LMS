import { z } from "zod"

export const UpdateNotificationSettingsSchema = z.object({
  courseUpdates: z.boolean(),
  discussionReplies: z.boolean(),
  assignmentDeadlines: z.boolean(),
  newEnrollments: z.boolean(),
})

export type UpdateNotificationSettingsInput = z.infer<typeof UpdateNotificationSettingsSchema>
