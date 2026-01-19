import { EnrollStudentsSchema } from "@/app/(dashboard)/data/schema"
import { NOTIFICATION_MESSAGES } from "@/lib/constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { resolver } from "@blitzjs/rpc"
import db, { EntityType, LogAction, NotificationType, UserRole } from "db"
import { enrollmentMailer } from "mailers/enrollment.mailer"

interface BuildEnrollmentNotificationsParams {
  studentIds: string[]
  courseId: string
  courseName: string
  teacherId: string
}

function buildEnrollmentNotifications({
  studentIds,
  courseId,
  courseName,
  teacherId,
}: BuildEnrollmentNotificationsParams) {
  return studentIds.map((studentId) => ({
    userId: studentId,
    senderId: teacherId,
    courseId,
    type: NotificationType.NEW_ENROLLMENT,
    title: NOTIFICATION_MESSAGES.ENROLLMENT_TITLE,
    message: NOTIFICATION_MESSAGES.ENROLLMENT_MESSAGE(courseName),
    isRead: false,
  }))
}

function buildEnrollmentData(studentIds: string[], courseId: string) {
  return studentIds.map((studentId) => ({
    courseId,
    studentId,
    progress: 0,
  }))
}

export default resolver.pipe(
  resolver.zod(EnrollStudentsSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ courseId, studentIds }, ctx) => {
    // Get course info for notification and email
    const course = await db.course.findUnique({
      where: { id: courseId },
      select: { title: true, description: true, teacherId: true },
    })

    // Create enrollments for each student
    const enrollmentData = buildEnrollmentData(studentIds, courseId)
    const enrollments = await db.enrollment.createMany({
      data: enrollmentData,
      skipDuplicates: true,
    })

    // Create notifications for enrolled students
    if (course) {
      const notificationData = buildEnrollmentNotifications({
        studentIds,
        courseId,
        courseName: course.title,
        teacherId: course.teacherId,
      })

      await db.notification.createMany({ data: notificationData })

      // Get students and teacher info for email
      const [students, teacher] = await Promise.all([
        db.user.findMany({
          where: { id: { in: studentIds } },
          select: { id: true, email: true, name: true },
        }),
        db.user.findUnique({
          where: { id: course.teacherId },
          select: { name: true },
        }),
      ])

      // Send enrollment emails
      Promise.all(
        students.map((student) =>
          enrollmentMailer({
            to: student.email,
            studentName: student.name || "Học viên",
            teacherName: teacher?.name || "Giáo viên",
            courseName: course.title,
            courseDescription: course.description,
            courseId,
          }).send()
        )
      ).catch((err) => {
        console.error("Failed to send enrollment emails:", err)
      })
    }

    // Log activity
    logActivity({
      actorId: ctx.session.userId ?? null,
      action: LogAction.UPDATE,
      entityType: EntityType.COURSE,
      entityId: courseId,
      metadata: {
        studentCount: enrollments.count,
        studentIds,
      },
    }).catch((err) => {
      console.error("Failed to write activity log", err)
    })

    return {
      count: enrollments.count,
      success: true,
    }
  }
)
