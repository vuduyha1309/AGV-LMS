import { CreateCourseSchema } from "@/app/(dashboard)/data/schema/create-course.schema"
import { z } from "zod"

export const UpdateCourseSchema = CreateCourseSchema.extend({
  id: z.string(),
})

export type UpdateCourseInput = z.infer<typeof UpdateCourseSchema>
