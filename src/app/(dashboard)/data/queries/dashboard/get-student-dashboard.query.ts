import { extractAssignments, flattenEnrollmentLessons } from "@/lib/helpers/dashboard.helper"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const studentId = ctx.session.userId

  const enrollmentsQuery = db.enrollment.findMany({
    where: { studentId },
    include: {
      course: {
        select: {
          id: true,
          title: true,
          imageUrl: true,
          modules: {
            orderBy: { position: "asc" },
            where: { isPublished: true },
            select: {
              id: true,
              title: true,
              lessons: {
                where: { isPublished: true },
                orderBy: { position: "asc" },
                select: {
                  id: true,
                  title: true,
                  duration: true,
                  type: true,
                  position: true,
                },
              },
            },
          },
        },
      },
    },
  })

  // 2. USER PROGRESS
  const progressQuery = db.userProgress.findMany({
    where: { studentId, isCompleted: true },
    select: {
      lessonId: true,
      completedAt: true,
      lesson: {
        select: { duration: true },
      },
    },
  })

  // 3. SUBMISSIONS
  const submissionsQuery = db.submission.findMany({
    where: { studentId },
    select: {
      id: true,
      assignmentId: true,
      status: true,
      submittedAt: true,
    },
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

  const [enrollmentsRaw, userProgress, submissions, recentActivities, student] = await Promise.all([
    enrollmentsQuery,
    progressQuery,
    submissionsQuery,
    recentActivitiesQuery,
    studentQuery,
  ])

  const enrollments = enrollmentsRaw.map(flattenEnrollmentLessons)

  const assignments = extractAssignments(enrollmentsRaw, userProgress)

  return {
    enrollments,
    userProgress,
    submissions,
    recentActivities,
    assignments,
    studentName: student?.name || "Sinh viên",
  }
})
