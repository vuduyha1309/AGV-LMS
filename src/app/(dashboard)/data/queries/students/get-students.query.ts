import {
  GetStudentsSchema,
  PaginatedStudentResult,
} from "@/app/(dashboard)/data/schema/students.schemas"
import { resolver } from "@blitzjs/rpc"
import { Prisma, UserRole } from "@prisma/client"
import db from "db"

export default resolver.pipe(
  resolver.authorize(UserRole.TEACHER),
  resolver.zod(GetStudentsSchema),
  async ({ search, tab, page, perPage }, ctx): Promise<PaginatedStudentResult> => {
    const teacherId = ctx.session.userId
    const skip = page * perPage

    const whereCondition: Prisma.UserWhereInput = {
      role: UserRole.STUDENT,
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    }

    if (tab === "MINE") {
      whereCondition.enrollments = {
        some: { course: { teacherId: teacherId } },
      }
    }

    const [totalCount, students] = await Promise.all([
      db.user.count({ where: whereCondition }),
      db.user.findMany({
        where: whereCondition,
        take: perPage,
        skip: skip,
        include: {
          enrollments: {
            include: { course: true },
          },
          SystemActivityLog: {
            take: 1,
            orderBy: { createdAt: "desc" },
            select: { createdAt: true },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
    ])

    const formattedStudents = students.map((student) => {
      const isMyStudent = student.enrollments.some((e) => e.course.teacherId === teacherId)
      const myEnrollments = student.enrollments.filter((e) => e.course.teacherId === teacherId)
      const displayEnrollments = myEnrollments.length > 0 ? myEnrollments : student.enrollments

      const totalProgress = displayEnrollments.reduce((acc, curr) => acc + (curr.progress || 0), 0)
      const avgProgress =
        displayEnrollments.length > 0 ? Math.round(totalProgress / displayEnrollments.length) : 0

      const lastStudyTime = displayEnrollments.sort(
        (a, b) => new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime()
      )[0]?.lastActiveAt

      const lastSystemActionTime = student.SystemActivityLog[0]?.createdAt

      const timestamps = [
        lastSystemActionTime ? new Date(lastSystemActionTime).getTime() : 0,
        lastStudyTime ? new Date(lastStudyTime).getTime() : 0,
        new Date(student.createdAt).getTime(),
      ]

      const realLastActiveTime = new Date(Math.max(...timestamps))

      return {
        id: student.id,
        name: student.name,
        email: student.email,
        image: student.image,
        avgProgress,
        lastActive: realLastActiveTime,
        joinDate: student.createdAt,
        isMyStudent,
        status: student.status,
        isCreatedByMe: student.creatorId === teacherId,
      }
    })

    return {
      students: formattedStudents,
      count: totalCount,
    }
  }
)
