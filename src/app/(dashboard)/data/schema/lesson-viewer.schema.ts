import { z } from "zod"

export const CompleteLessonSchema = z.object({
  lessonId: z.string(),
})

export type CompleteLessonInput = z.infer<typeof CompleteLessonSchema>
