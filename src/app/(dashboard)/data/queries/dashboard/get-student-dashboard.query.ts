import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const studentId = ctx.session.userId

  // 1. ENROLLMENTS
  const enrollmentsQuery = db.enrollment.findMany({
    where: { studentId },
    include: {
      course: {
        select: {
          id: true,
          title: true,
          imageUrl: true,
          lessons: { select: { id: true, duration: true } },
          assignments: {
            where: { assignmentStatus: "PUBLISHED" },
            select: { id: true, deadline: true },
          },
        },
      },
    },
  })

  // 2. USER PROGRESS
  const progressQuery = db.userProgress.findMany({
    where: {
      studentId,
      isCompleted: true,
    },
    select: {
      completedAt: true,
      lesson: { select: { duration: true } },
    },
  })

  // 3. SUBMISSIONS
  const submissionsQuery = db.submission.findMany({
    where: { studentId },
    select: { assignmentId: true, status: true },
  })

  // 4. RECENT ACTIVITIES
  const recentActivitiesQuery = db.systemActivityLog.findMany({
    where: { actorId: studentId },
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

  // 5. STUDENT INFO
  const studentQuery = db.user.findUnique({
    where: { id: studentId },
    select: { name: true },
  })

  const [enrollments, userProgress, submissions, recentActivities, student] = await Promise.all([
    enrollmentsQuery,
    progressQuery,
    submissionsQuery,
    recentActivitiesQuery,
    studentQuery,
  ])

  return {
    enrollments,
    userProgress,
    submissions,
    recentActivities,
    studentName: student?.name || "Sinh viên",
  }
})
