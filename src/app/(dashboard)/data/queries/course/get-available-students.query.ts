"use server"

import { GetAvailableStudentsSchema } from "@/app/(dashboard)/data/schema"
import { AvailableStudentResult } from "@/lib/types/course.types"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(GetAvailableStudentsSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ courseId, search }) => {
    // Get all students not enrolled
    const students = await db.user.findMany({
      where: {
        role: UserRole.STUDENT,
        enrollments: { none: { courseId } },
        ...(search && {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { email: { contains: search, mode: "insensitive" } },
          ],
        }),
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
      },
      orderBy: { name: "asc" },
      take: 50,
    })

    // Map to result with generated student code
    const result: AvailableStudentResult[] = students.map((student, index) => ({
      id: student.id,
      name: student.name,
      email: student.email,
      image: student.image,
      studentCode: `SV${String(index + 1).padStart(7, "0")}`,
    }))

    return result
  }
)
