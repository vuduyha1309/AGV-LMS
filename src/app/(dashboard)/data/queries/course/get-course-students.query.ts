"use server"

import { CourseStudentsInputSchema, deriveEnrollmentStatus } from "@/app/(dashboard)/data/schema"
import {
  CourseStudentResult,
  CourseStudentsStats,
  DerivedEnrollmentStatus,
} from "@/lib/types/course.types"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(CourseStudentsInputSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ courseId, filter }) => {
    const enrollments = await db.enrollment.findMany({
      where: { courseId },
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
      },
      orderBy: { enrollmentDate: "desc" },
    })

    // Map to result type
    const students: CourseStudentResult[] = enrollments.map((enrollment, index) => {
      const status = deriveEnrollmentStatus(enrollment.progress, enrollment.completedAt)
      return {
        id: enrollment.id,
        studentId: enrollment.studentId,
        studentName: enrollment.student.name,
        studentEmail: enrollment.student.email,
        studentImage: enrollment.student.image,
        studentCode: `STUDENT-${index + 1}`,
        enrollmentDate: enrollment.enrollmentDate,
        progress: Math.round(enrollment.progress),
        completedAt: enrollment.completedAt,
        lastActiveAt: enrollment.lastActiveAt,
        status,
      }
    })

    // Calculate stats
    const stats: CourseStudentsStats = {
      total: students.length,
      activeOnly: students.filter((s) => s.status === DerivedEnrollmentStatus.ActiveOnly).length,
      inProgress: students.filter((s) => s.status === DerivedEnrollmentStatus.InProgress).length,
      completed: students.filter((s) => s.status === DerivedEnrollmentStatus.Completed).length,
    }

    // Apply filter
    let filteredStudents = students
    if (filter) {
      filteredStudents = students.filter((s) => s.status === filter)
    }

    return {
      students: filteredStudents,
      stats,
    }
  }
)
