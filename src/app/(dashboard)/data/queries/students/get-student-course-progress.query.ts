import { processEnrollmentData } from "@/lib/helpers/learning-details.helper"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const GetStudentCourseProgressSchema = z.object({
  studentId: z.string(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetStudentCourseProgressSchema),
  async ({ studentId }) => {
    const enrollments = await db.enrollment.findMany({
      where: { studentId },
      include: {
        course: {
          include: {
            modules: {
              include: {
                lessons: {
                  include: {
                    userProgress: { where: { studentId } },
                    assignment: {
                      include: {
                        submissions: { where: { studentId } },
                      },
                    },
                  },
                  orderBy: { position: "asc" },
                },
              },
              orderBy: { position: "asc" },
            },
          },
        },
      },
    })

    return enrollments.map(processEnrollmentData)
  }
)
