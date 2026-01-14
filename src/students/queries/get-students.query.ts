import { resolver } from "@blitzjs/rpc"
import db from "db"
import { UserRole, Prisma } from "@prisma/client"
import { GetStudentsSchema, PaginatedStudentResult } from "@/students/students.schemas"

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

      const lastActive = displayEnrollments.sort(
        (a, b) => new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime()
      )[0]?.lastActiveAt

      const joinDate = displayEnrollments[0]?.enrollmentDate

      return {
        id: student.id,
        name: student.name,
        email: student.email,
        image: student.image,
        avgProgress,
        lastActive: lastActive || student.updatedAt,
        joinDate: joinDate || student.createdAt,
        isMyStudent,
      }
    })

    return {
      students: formattedStudents,
      count: totalCount,
    }
  }
)
