import { resolver } from "@blitzjs/rpc"
import db from "db"
import { AssignmentStatus, CourseStatus } from "@prisma/client"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const teacherId = ctx.session.userId
  const now = new Date()

  // 1. COURSES
  const courses = await db.course.findMany({
    where: { teacherId },
    select: { id: true, createdAt: true },
  })

  // 2. ENROLLMENTS
  const enrollments = await db.enrollment.findMany({
    where: { course: { teacherId } },
    select: { id: true, enrollmentDate: true },
  })

  // 3. SUBMISSIONS
  const submissions = await db.submission.findMany({
    where: { assignment: { course: { teacherId } } },
    select: {
      id: true,
      status: true,
      score: true,
      gradedAt: true,
      submittedAt: true,
      assignment: { select: { maxScore: true } },
    },
  })

  // 4. UPCOMING
  const upcomingAssignments = await db.assignment.findMany({
    where: {
      course: { teacherId },
      deadline: { gte: now },
      assignmentStatus: AssignmentStatus.PUBLISHED,
    },
    orderBy: { deadline: "asc" },
    take: 3,
    select: {
      id: true,
      title: true,
      deadline: true,
      assignmentStatus: true,
      course: { select: { title: true } },
    },
  })

  // 5. QUICK ACCESS
  const quickCourses = await db.course.findMany({
    where: { teacherId, status: CourseStatus.PUBLISHED },
    orderBy: { updatedAt: "desc" },
    take: 2,
    select: { id: true, title: true, status: true },
  })

  // 6. TEACHER INFO
  const teacher = await db.user.findUnique({
    where: { id: teacherId },
    select: { name: true },
  })

  return {
    courses,
    enrollments,
    submissions,
    upcomingAssignments,
    quickCourses,
    teacherName: teacher?.name || "Teacher",
  }
})
