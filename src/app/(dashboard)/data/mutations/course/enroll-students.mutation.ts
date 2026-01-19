import { EnrollStudentsSchema } from "@/app/(dashboard)/data/schema"
import { SchedulerService } from "@/app/hooks/services/scheduler.service"
import { NOTIFICATION_MESSAGES } from "@/lib/constants"
import { ENROLLMENT_CONSTANTS } from "@/lib/constants/enrollment.constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { resolver } from "@blitzjs/rpc"
import db, {
  AttendanceStatus,
  ClassType,
  EntityType,
  ExamType,
  LogAction,
  NotificationType,
  UserRole,
} from "db"
import { enrollmentMailer } from "mailers/enrollmentMailer"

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
  // eslint-disable-next-line max-lines-per-function
  async ({ courseId, studentIds }, ctx) => {
    const course = await db.course.findUnique({
      where: { id: courseId },
      include: {
        modules: {
          orderBy: { position: "asc" },
          include: {
            lessons: {
              where: { isPublished: true },
              orderBy: { position: "asc" },
              select: { id: true, title: true, duration: true },
            },
          },
        },
      },
    })

    if (!course) throw new Error(ENROLLMENT_CONSTANTS.ERRORS.COURSE_NOT_FOUND)

    const allLessons = course.modules.flatMap((m) =>
      m.lessons.map((l) => ({
        ...l,
        moduleId: m.id,
      }))
    )

    const enrollmentData = buildEnrollmentData(studentIds, courseId)
    const enrollments = await db.enrollment.createMany({
      data: enrollmentData,
      skipDuplicates: true,
    })

    const today = new Date()

    for (const studentId of studentIds) {
      const busySchedules = await db.attendance.findMany({
        where: {
          userId: studentId,
          OR: [
            { classSession: { startTime: { gte: today } } },
            { examSession: { startTime: { gte: today } } },
          ],
        },
        include: { classSession: true, examSession: true },
      })

      const busyDates = busySchedules
        .map((att) => att.classSession?.startTime || att.examSession?.startTime)
        .filter((d): d is Date => !!d)

      const { sessions, examDate } = SchedulerService.generateSchedule(allLessons, today, busyDates)

      for (const session of sessions) {
        const createdSession = await db.classSession.create({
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

        await db.attendance.create({
          data: {
            userId: studentId,
            classSessionId: createdSession.id,

            status: AttendanceStatus.ABSENT,
          },
        })
      }

      if (examDate) {
        const createdExam = await db.examSession.create({
          data: {
            title: `${ENROLLMENT_CONSTANTS.DEFAULTS.EXAM_PREFIX}${course.title}`,
            startTime: examDate,

            endTime: new Date(
              examDate.getTime() + ENROLLMENT_CONSTANTS.DEFAULTS.EXAM_DURATION_MINUTES * 60000
            ),
            courseId: courseId,

            type: ExamType.FINAL,
            maxScore: 100,
          },
        })

        await db.attendance.create({
          data: {
            userId: studentId,
            examSessionId: createdExam.id,
            status: AttendanceStatus.ABSENT,
          },
        })
      }
    }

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
          // 👇 10. Default name từ constants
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

    // --- NOTIFICATIONS & LOGS ---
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
        studentCount: enrollments.count,
        studentIds,
        autoScheduled: true,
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
