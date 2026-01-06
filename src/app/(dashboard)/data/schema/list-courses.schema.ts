import { CourseStatus, Prisma } from "@prisma/client"
import { z } from "zod"

export const GetCoursesSchema = z.object({
  search: z.string().optional(),
  status: z.nativeEnum(CourseStatus).optional(),
})

const courseWithCounts = Prisma.validator<Prisma.CourseDefaultArgs>()({
  include: {
    _count: {
      select: {
        enrollments: true,
        modules: true,
      },
    },

    modules: {
      include: {
        _count: {
          select: {
            lessons: true,
          },
        },
      },
    },
  },
})
type CourseWithRelations = Prisma.CourseGetPayload<typeof courseWithCounts>

export type GetCoursesInput = z.infer<typeof GetCoursesSchema>
export interface CourseWithCounts extends Omit<CourseWithRelations, "modules"> {
  lessonCount: number
}
