"use server"

import { GetStudentCoursesSchema } from "@/app/(dashboard)/data/schema/student-courses.schema"
import { ARRAY_LENGTH } from "@/lib/constants"
import { EnrolledCourse, StudentCourseFilterStatus } from "@/lib/types/course.types"
import { resolver } from "@blitzjs/rpc"
import db, { UserRole } from "db"

export default resolver.pipe(
  resolver.zod(GetStudentCoursesSchema),
  resolver.authorize(UserRole.STUDENT),

  async (input, ctx) => {
    const userId = ctx.session.userId
    const { search, status } = input

    const enrollments = await db.enrollment.findMany({
      where: {
        studentId: userId,
        course: search
          ? {
              title: {
                contains: search.trim(),
                mode: "insensitive",
              },
            }
          : undefined,
      },
      orderBy: { lastActiveAt: "desc" },
      include: {
        course: {
          include: {
            teacher: {
              select: {
                name: true,
                image: true,
              },
            },
            modules: {
              include: {
                _count: {
                  select: { lessons: true },
                },
              },
            },
          },
        },
      },
    })

    // Map to EnrolledCourse type
    let courses: EnrolledCourse[] = enrollments.map((enrollment) => {
      const lessonCount = enrollment.course.modules.reduce(
        (total, module) => total + module._count.lessons,
        0
      )

      return {
        id: enrollment.id,
        courseId: enrollment.course.id,
        title: enrollment.course.title,
        description: enrollment.course.description,
        imageUrl: enrollment.course.imageUrl,
        lessonCount,
        progress: Math.round(enrollment.progress),
        lastActiveAt: enrollment.lastActiveAt,
        enrollmentDate: enrollment.enrollmentDate,
        teacher: {
          name: enrollment.course.teacher.name,
          image: enrollment.course.teacher.image,
        },
      }
    })

    // Filter by status
    if (status === StudentCourseFilterStatus.IN_PROGRESS) {
      courses = courses.filter(
        (c) => c.progress >= ARRAY_LENGTH.HAS_ITEMS && c.progress < ARRAY_LENGTH.COMPLETED
      )
    } else if (status === StudentCourseFilterStatus.COMPLETED) {
      courses = courses.filter((c) => c.progress === ARRAY_LENGTH.COMPLETED)
    }

    return courses
  }
)
