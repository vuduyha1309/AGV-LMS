import { processEnrollmentData } from "@/lib/helpers/learning-details.helper"
import { resolver } from "@blitzjs/rpc"
import { NotFoundError } from "blitz"
import db from "db"
import { z } from "zod"

const GetStudentLearningDetailsSchema = z.object({
  studentId: z.string(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetStudentLearningDetailsSchema),
  async ({ studentId }) => {
    const student = await db.user.findFirst({
      where: { id: studentId },
      include: {
        enrollments: {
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
        },
      },
    })

    if (!student) throw new NotFoundError("Student not found")

    const activityLogs = await db.systemActivityLog.findMany({
      where: { actorId: studentId },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        action: true,
        entityType: true,
        entityId: true,
        createdAt: true,
        metadata: true,
      },
    })

    const coursesData = student.enrollments.map(processEnrollmentData)
    return {
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        image: student.image,
      },
      courses: coursesData,
      activityLogs,
    }
  }
)
