import { ARRAY_LENGTH, NOTIFICATION_MESSAGES } from "@/lib/constants"
import { ENROLLMENT_CONSTANTS } from "@/lib/constants/enrollment.constants"
import { SchedulerService } from "@/lib/hooks/schedule/useScheduler"
import { AttendanceWithSession } from "@/lib/types/prisma.types"
import { LessonInput } from "@/lib/types/scheduler.types"
import { AuthorizationError } from "blitz"
import db, { AttendanceStatus, ClassType, NotificationType, Prisma } from "db"

export async function updateEnrollmentsAfterLessons(
  tx: Prisma.TransactionClient,
  studentId: string,
  lessonIds: string[]
) {
  if (!lessonIds || lessonIds.length === ARRAY_LENGTH.EMPTY) return

  const lessons = await tx.lesson.findMany({
    where: { id: { in: lessonIds } },
    select: { id: true, module: { select: { courseId: true } } },
  })

  type LessonWithModule = { id: string; module: { courseId: string } }
  const courseIds = Array.from(new Set(lessons.map((l: LessonWithModule) => l.module.courseId)))
  if (courseIds.length === ARRAY_LENGTH.EMPTY) return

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
    const totalLessons = totalByCourse[courseId] ?? ARRAY_LENGTH.EMPTY
    if (totalLessons === ARRAY_LENGTH.EMPTY) continue

    const completedLessons = completedByCourse[courseId] ?? ARRAY_LENGTH.EMPTY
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

    // Check maxStudents limit
    if (course.maxStudents) {
      const currentEnrollmentCount = await db.enrollment.count({
        where: { courseId },
      })
      const remainingSlots = course.maxStudents - currentEnrollmentCount

      if (studentIds.length > remainingSlots) {
        throw new AuthorizationError(
          ENROLLMENT_CONSTANTS.ERRORS.MAX_STUDENTS_EXCEEDED(
            Math.max(ARRAY_LENGTH.EMPTY, remainingSlots)
          )
        )
      }
    }

    const allLessons: LessonInput[] = course.modules.flatMap((m) =>
      m.lessons.map((l) => ({
        id: l.id,
        title: l.title,
        duration: l.duration ?? 45,
        moduleId: m.id,
      }))
    )

    if (allLessons.length === ARRAY_LENGTH.EMPTY) {
      throw new AuthorizationError(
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

  static async updateEnrollmentProgress(userId: string, courseId: string) {
    const totalLessons = await db.lesson.count({
      where: {
        module: { courseId },
      },
    })

    if (totalLessons === ARRAY_LENGTH.EMPTY) return

    // Count completed lessons
    const completedLessons = await db.userProgress.count({
      where: {
        studentId: userId,
        isCompleted: true,
        lesson: {
          module: { courseId },
        },
      },
    })

    const progress = Math.round((completedLessons / totalLessons) * 100)

    // Update enrollment
    await db.enrollment.updateMany({
      where: {
        studentId: userId,
        courseId,
      },
      data: {
        progress,
        lastActiveAt: new Date(),
        ...(progress === ARRAY_LENGTH.COMPLETED ? { completedAt: new Date() } : {}),
      },
    })
  }
  // Update progress for all students
  static async updateAllEnrollmentsProgress(courseId: string) {
    // Count total lessons in the course
    const totalLessons = await db.lesson.count({
      where: {
        module: { courseId },
      },
    })

    // If no lessons, reset progress to 0 for all
    if (totalLessons === ARRAY_LENGTH.EMPTY) {
      await db.enrollment.updateMany({
        where: { courseId },
        data: { progress: 0, completedAt: null },
      })
      return
    }

    const BATCH_SIZE = 100
    let skip = 0
    while (true) {
      // Get all enrollments for the course
      const enrollments = await db.enrollment.findMany({
        where: { courseId },
        select: { studentId: true },
        take: BATCH_SIZE,
        skip: skip,
      })

      if (enrollments.length === 0) break

      const studentIds = enrollments.map((e) => e.studentId)

      // Update progress for each student
      // GroupBy UserProgress to get completed count for each student
      const progressCounts = await db.userProgress.groupBy({
        by: ["studentId"],
        where: {
          isCompleted: true,
          lesson: { module: { courseId } },
          studentId: { in: studentIds },
        },
        _count: { lessonId: true },
      })

      // Map studentId -> completedCount
      const completedMap = new Map<string, number>()
      progressCounts.forEach((p) => {
        completedMap.set(p.studentId, p._count.lessonId)
      })

      const updates = enrollments.map((enrollment) => {
        const completedCount = completedMap.get(enrollment.studentId) ?? 0
        const progress = Math.round((completedCount / totalLessons) * 100)
        const isCompleted = progress === 100 // Giả sử ARRAY_LENGTH.COMPLETED là 100

        return db.enrollment.update({
          where: {
            studentId_courseId: {
              studentId: enrollment.studentId,
              courseId,
            },
          },
          data: {
            progress,
            completedAt: isCompleted ? new Date() : null,
          },
        })
      })

      await db.$transaction(updates)

      skip += BATCH_SIZE
    }
  }
}
