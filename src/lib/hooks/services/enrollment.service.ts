import { ARRAY_LENGTH, NOTIFICATION_MESSAGES } from "@/lib/constants"
import { ENROLLMENT_CONSTANTS } from "@/lib/constants/enrollment.constants"
import { SchedulerService } from "@/lib/hooks/schedule/useScheduler"
import { AttendanceWithSession } from "@/lib/types/prisma.types"
import { LessonInput } from "@/lib/types/scheduler.types"
import db, { AttendanceStatus, ClassType, NotificationType, Prisma } from "db"

export async function updateEnrollmentsAfterLessons(
  tx: Prisma.TransactionClient,
  studentId: string,
  lessonIds: string[]
) {
  if (!lessonIds || lessonIds.length === 0) return

  const lessons = await tx.lesson.findMany({
    where: { id: { in: lessonIds } },
    select: { id: true, module: { select: { courseId: true } } },
  })

  type LessonWithModule = { id: string; module: { courseId: string } }
  const courseIds = Array.from(new Set(lessons.map((l: LessonWithModule) => l.module.courseId)))
  if (courseIds.length === 0) return

  const lessonsForCourses = await tx.lesson.findMany({
    where: { module: { courseId: { in: courseIds } } },
    select: { id: true, module: { select: { courseId: true } } },
  })

  type LessonForCourse = { id: string; module: { courseId: string } }
  const totalByCourse = lessonsForCourses.reduce<Record<string, number>>(
    (acc, l: LessonForCourse) => {
      const cid = l.module.courseId
      acc[cid] = (acc[cid] || 0) + 1
      return acc
    },
    {}
  )

  const completedProgress = await tx.userProgress.findMany({
    where: {
      studentId,
      isCompleted: true,
      lesson: { module: { courseId: { in: courseIds } } },
    },
    select: { lesson: { select: { module: { select: { courseId: true } } } } },
  })

  type CompletedProgressItem = { lesson: { module: { courseId: string } } }
  const completedByCourse = completedProgress.reduce<Record<string, number>>(
    (acc, p: CompletedProgressItem) => {
      const cid = p.lesson.module.courseId
      acc[cid] = (acc[cid] || 0) + 1
      return acc
    },
    {}
  )

  for (const courseId of courseIds) {
    const totalLessons = totalByCourse[courseId] ?? 0
    if (totalLessons === ARRAY_LENGTH.EMPTY) continue

    const completedLessons = completedByCourse[courseId] ?? 0
    const progress = Math.round((completedLessons / totalLessons) * 100)

    await tx.enrollment.updateMany({
      where: { studentId, courseId },
      data: {
        progress,
        lastActiveAt: new Date(),
        ...(progress === ARRAY_LENGTH.COMPLETED ? { completedAt: new Date() } : {}),
      },
    })
  }
}

export class EnrollmentService {
  static async enrollStudents(courseId: string, studentIds: string[], teacherId: string) {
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

    return db.$transaction(async (tx) => {
      // 1. Create Enrollments
      const enrollmentData = studentIds.map((studentId) => ({
        courseId,
        studentId,
        progress: 0,
      }))

      const enrollments = await tx.enrollment.createMany({
        data: enrollmentData,
        skipDuplicates: true,
      })

      // 2. Schedule sessions for each student
      const today = new Date()
      for (const studentId of studentIds) {
        const busySlots = await this.getBusySlots(tx, studentId, today)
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

      // 3. Create Notifications
      const notificationData = studentIds.map((studentId) => ({
        userId: studentId,
        senderId: teacherId,
        courseId,
        type: NotificationType.NEW_ENROLLMENT,
        title: NOTIFICATION_MESSAGES.ENROLLMENT_TITLE,
        message: NOTIFICATION_MESSAGES.ENROLLMENT_MESSAGE(course.title),
        isRead: false,
      }))

      await tx.notification.createMany({ data: notificationData })

      return { count: enrollments.count, courseTitle: course.title }
    })
  }

  private static async getBusySlots(tx: Prisma.TransactionClient, studentId: string, since: Date) {
    const existingAttendances = (await tx.attendance.findMany({
      where: {
        userId: studentId,
        classSession: { startTime: { gte: since } },
      },
      include: { classSession: true },
    })) as AttendanceWithSession[]

    return existingAttendances
      .map((att) => {
        if (att.classSession) {
          return { start: att.classSession.startTime, end: att.classSession.endTime }
        }
        return null
      })
      .filter((slot): slot is { start: Date; end: Date } => slot !== null)
  }
}
