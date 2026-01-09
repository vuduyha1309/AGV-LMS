import { resolver } from "@blitzjs/rpc"
import db from "db"
import { CourseStatus } from "@prisma/client"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const teacherId = ctx.session.userId

  // 1. COURSES
  const coursesQuery = db.course.findMany({
    where: { teacherId },
    select: { id: true, createdAt: true },
  })

  // 2. ENROLLMENTS
  const enrollmentsQuery = db.enrollment.findMany({
    where: { course: { teacherId } },
    select: { id: true, enrollmentDate: true, studentId: true },
  })

  // 3. RECENT ACTIVITIES
  const recentActivitiesQuery = db.systemActivityLog.findMany({
    where: { actorId: teacherId },
    orderBy: { createdAt: "desc" },
    take: 5,
    select: {
      id: true,
      action: true,
      entityType: true,
      entityId: true,
      createdAt: true,
      metadata: true,
    },
  })

  // 4. QUICK ACCESS
  const quickCoursesQuery = db.course.findMany({
    where: { teacherId, status: CourseStatus.PUBLISHED },
    orderBy: { updatedAt: "desc" },
    take: 2,
    select: { id: true, title: true, status: true },
  })

  // 5. TEACHER INFO
  const teacherQuery = db.user.findUnique({
    where: { id: teacherId },
    select: { name: true },
  })

  const [courses, enrollments, recentActivities, quickCourses, teacher] = await Promise.all([
    coursesQuery,
    enrollmentsQuery,
    recentActivitiesQuery,
    quickCoursesQuery,
    teacherQuery,
  ])

  const studentIds = Array.from(new Set(enrollments.map((e) => e.studentId)))

  const submissions = await db.submission.findMany({
    where: {
      studentId: { in: studentIds },
    },
    select: {
      id: true,
      status: true,
      score: true,
      gradedAt: true,
      submittedAt: true,
      assignment: {
        select: { maxScore: true },
      },
    },
  })

  return {
    courses,
    enrollments,
    submissions,
    recentActivities,
    quickCourses,
    teacherName: teacher?.name || "Giáo viên",
  }
})
