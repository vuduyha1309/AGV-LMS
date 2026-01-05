import { resolver } from "@blitzjs/rpc"
import db from "db"
import { UserRole } from "@prisma/client"

import { GetStudentsSchema, StudentListResult } from "@/students/students.schemas"

export default resolver.pipe(
  resolver.authorize(UserRole.TEACHER),
  resolver.zod(GetStudentsSchema),
  async ({ search }, ctx): Promise<StudentListResult[]> => {
    const teacherId = ctx.session.userId

    const students = await db.user.findMany({
      where: {
        role: UserRole.STUDENT,
        ...(search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { email: { contains: search, mode: "insensitive" } },
              ],
            }
          : {}),
        enrollments: {
          some: { course: { teacherId } },
        },
      },
      include: {
        enrollments: {
          where: { course: { teacherId } },
          select: {
            id: true,
            progress: true,
            lastActiveAt: true,
            createdAt: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    const formattedStudents = students.map((student) => {
      const totalProgress = student.enrollments.reduce((acc, curr) => acc + (curr.progress || 0), 0)
      const avgProgress =
        student.enrollments.length > 0 ? Math.round(totalProgress / student.enrollments.length) : 0

      const lastActive = student.enrollments.sort(
        (a, b) => new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime()
      )[0]?.lastActiveAt

      const joinDate = student.enrollments[0]?.createdAt

      return {
        id: student.id,
        name: student.name,
        email: student.email,
        image: student.image,
        avgProgress,
        lastActive: lastActive || null,
        joinDate: joinDate || null,
      }
    })

    return formattedStudents
  }
)
