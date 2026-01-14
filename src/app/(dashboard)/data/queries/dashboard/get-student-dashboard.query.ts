import { resolver } from "@blitzjs/rpc"
import db from "db"
import { LessonType } from "@prisma/client"

// eslint-disable-next-line max-lines-per-function
export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const studentId = ctx.session.userId

  // 1. QUERY TỔNG HỢP: Lấy Enrollments -> Modules -> Lessons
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
        select: {
          duration: true,
        },
      },
    },
  })

  // 3. SUBMISSIONS (ĐÃ SỬA LỖI TẠI ĐÂY)
  const submissionsQuery = db.submission.findMany({
    where: { studentId },
    select: {
      id: true,
      assignmentId: true,
      status: true,
      submittedAt: true,
    },
  })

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

  const studentQuery = db.user.findUnique({
    where: { id: studentId },
    select: { name: true },
  })

  // Thực thi song song
  const [enrollmentsRaw, userProgress, submissions, recentActivities, student] = await Promise.all([
    enrollmentsQuery,
    progressQuery,
    submissionsQuery,
    recentActivitiesQuery,
    studentQuery,
  ])

  // --- XỬ LÝ DỮ LIỆU ---

  // A. Làm phẳng danh sách bài học cho Dashboard
  const enrollments = enrollmentsRaw.map((enrollment) => {
    const allLessons = enrollment.course.modules.flatMap((m) => m.lessons)
    return {
      ...enrollment,
      course: {
        ...enrollment.course,
        lessons: allLessons,
      },
    }
  })

  // B. TẠO DANH SÁCH BÀI TẬP TỪ LESSON

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const assignments: any[] = []

  enrollmentsRaw.forEach((enrollment) => {
    enrollment.course.modules.forEach((module) => {
      module.lessons.forEach((lesson) => {
        if (lesson.type === LessonType.ASSIGNMENT) {
          const isCompleted = userProgress.some((p) => p.lessonId === lesson.id)

          assignments.push({
            id: lesson.id,
            title: lesson.title,
            courseTitle: enrollment.course.title,
            duration: lesson.duration || 0,
            status: isCompleted ? "COMPLETED" : "PENDING",
            dueDate: null,
            createdAt: new Date(),
          })
        }
      })
    })
  })

  return {
    enrollments,
    userProgress,
    submissions,
    recentActivities,
    assignments,
    studentName: student?.name || "Sinh viên",
  }
})
