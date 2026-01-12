import { z } from "zod"
import { CreateCourseSchema } from "./create-course.schema"

export const UpdateCourseSchema = CreateCourseSchema.extend({
  id: z.string(),
})

export type UpdateCourseInput = z.infer<typeof UpdateCourseSchema>
