import { EnrollStudentsSchema } from "@/app/(dashboard)/data/schema"
import { SchedulerService } from "@/app/hooks/schedule/useScheduler"
import { NOTIFICATION_MESSAGES } from "@/lib/constants"
import { ENROLLMENT_CONSTANTS } from "@/lib/constants/enrollment.constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { LessonInput } from "@/lib/types/scheduler.types"
import { resolver } from "@blitzjs/rpc"
import db, {
  AttendanceStatus,
  ClassType,
  EntityType,
  LogAction,
  NotificationType,
  UserRole,
} from "db"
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
  resolver.authorize(UserRole.TEACHER),
  resolver.zod(EnrollStudentsSchema),

  async ({ courseId, studentIds }, ctx) => {
    const course = await db.course.findUnique({
      where: { id: courseId },
      include: {
        modules: {
          orderBy: { position: "asc" },
          include: {
            lessons: {
              orderBy: { position: "asc" },
              select: { id: true, title: true, duration: true },
            },
          },
        },
      },
    })

    if (!course) throw new Error(ENROLLMENT_CONSTANTS.ERRORS.COURSE_NOT_FOUND)

    const allLessons: LessonInput[] = course.modules.flatMap((m) =>
      m.lessons.map((l) => ({
        id: l.id,
        title: l.title,
        duration: l.duration ?? 45,
        moduleId: m.id,
      }))
    )

    if (allLessons.length === 0) {
      throw new Error(
        "Khóa học này chưa có nội dung bài học nào. Vui lòng thêm bài học trước khi ghi danh sinh viên để hệ thống có thể xếp lịch."
      )
    }

    const transactionResult = await db.$transaction(async (tx) => {
      const enrollmentData = buildEnrollmentData(studentIds, courseId)
      const enrollments = await tx.enrollment.createMany({
        data: enrollmentData,
        skipDuplicates: true,
      })

      const today = new Date()

      for (const studentId of studentIds) {
        const existingAttendances = await tx.attendance.findMany({
          where: {
            userId: studentId,
            classSession: { startTime: { gte: today } },
          },
          include: { classSession: true },
        })

        const busySlots = existingAttendances
          .map((att) => {
            if (att.classSession) {
              return { start: att.classSession.startTime, end: att.classSession.endTime }
            }
            return null
          })
          .filter((slot): slot is { start: Date; end: Date } => slot !== null)

        const { sessions } = SchedulerService.generateSchedule(allLessons, today, busySlots)

        for (const session of sessions) {
          const createdSession = await tx.classSession.create({
            data: {
              title:
                session.lessons.length > 1
                  ? `${session.lessons[0]?.title} (+${session.lessons.length - 1} bài khác)`
                  : session.lessons[0]?.title || ENROLLMENT_CONSTANTS.DEFAULTS.SESSION_TITLE,
              description: session.lessons.map((l) => l.title).join("\n"),
              startTime: session.startTime,
              endTime: session.endTime,
              courseId: courseId,
              moduleId: session.moduleId,
              type: ClassType.LECTURE,
              instructorId: course.teacherId,
            },
          })

          await tx.attendance.create({
            data: {
              userId: studentId,
              classSessionId: createdSession.id,
              status: AttendanceStatus.ABSENT,
            },
          })
        }
      }

      return enrollments
    })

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

    Promise.all(
      students.map((student) =>
        enrollmentMailer({
          to: student.email,
          studentName: student.name || ENROLLMENT_CONSTANTS.DEFAULTS.STUDENT_NAME,
          teacherName: teacher?.name || ENROLLMENT_CONSTANTS.DEFAULTS.TEACHER_NAME,
          courseName: course.title,
          courseDescription: course.description || "",
          courseId,
        }).send()
      )
    ).catch((err) => {
      console.error("Failed to send enrollment emails:", err)
    })

    const notificationData = buildEnrollmentNotifications({
      studentIds,
      courseId,
      courseName: course.title,
      teacherId: course.teacherId,
    })
    await db.notification.createMany({ data: notificationData })

    logActivity({
      actorId: ctx.session.userId ?? null,
      action: LogAction.UPDATE,
      entityType: EntityType.COURSE,
      entityId: courseId,
      metadata: {
        studentCount: transactionResult.count,
        studentIds,
        autoScheduled: true,
      },
    }).catch((err) => {
      console.error("Failed to write activity log", err)
    })

    return {
      count: transactionResult.count,
      success: true,
    }
  }
)
