import { CourseWithRelations } from "@/lib/types/prisma.types"
import { CourseStatus } from "@prisma/client"
import { z } from "zod"

export const GetCoursesSchema = z.object({
  search: z.string().optional(),
  status: z.nativeEnum(CourseStatus).optional(),
})

export type GetCoursesInput = z.infer<typeof GetCoursesSchema>

export interface CourseWithCounts extends Omit<CourseWithRelations, "modules"> {
  lessonCount: number
}
