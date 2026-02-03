import { AttendanceStatus, ClassType, LessonType } from "@prisma/client"
import { addDays, addMinutes, getDay, isAfter, setHours, setMinutes } from "date-fns"
import db from "db"

const CONFIG = {
  START_HOUR: 8,
  END_HOUR: 17,
  TIME_STEP: 30,
}

const isSlotBusy = (
  candidateStart: Date,
  duration: number,
  busySlots: { start: Date; end: Date }[]
) => {
  const candidateEnd = addMinutes(candidateStart, duration)
  return busySlots.some((slot) => {
    return candidateStart < slot.end && candidateEnd > slot.start
  })
}

const findNextAvailableSlot = (
  startFromDate: Date,
  duration: number,
  busySlots: { start: Date; end: Date }[]
) => {
  let checkDate = new Date(startFromDate)

  const minutes = checkDate.getMinutes()
  const remainder = minutes % CONFIG.TIME_STEP
  if (remainder !== 0) {
    checkDate = addMinutes(checkDate, CONFIG.TIME_STEP - remainder)
  }

  for (let i = 0; i < 365 * 24 * 2; i++) {
    const day = getDay(checkDate)

    if (day === 0) {
      checkDate = addDays(checkDate, 1)
      checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
      continue
    }

    const currentHour = checkDate.getHours()

    if (currentHour < CONFIG.START_HOUR) {
      checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
    } else if (currentHour >= CONFIG.END_HOUR) {
      checkDate = addDays(checkDate, 1)
      checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
      continue
    }

    const expectedEndTime = addMinutes(checkDate, duration)
    const limitTime = setHours(setMinutes(checkDate, 0), CONFIG.END_HOUR)

    if (isAfter(expectedEndTime, limitTime)) {
      checkDate = addDays(checkDate, 1)
      checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
      continue
    }

    if (!isSlotBusy(checkDate, duration, busySlots)) {
      return checkDate
    }

    checkDate = addMinutes(checkDate, CONFIG.TIME_STEP)
  }

  return addDays(new Date(), 1)
}

export const appendScheduleForNewLesson = async (
  lessonId: string,
  moduleId: string,
  title: string,
  durationMinutes = 45
) => {
  try {
    const lesson = await db.lesson.findUnique({
      where: { id: lessonId },
      select: { type: true },
    })

    const moduleInfo = await db.module.findUnique({
      where: { id: moduleId },
      select: { courseId: true, course: { select: { teacherId: true } } },
    })

    if (!moduleInfo || !moduleInfo.course) return

    const { courseId } = moduleInfo
    const { teacherId } = moduleInfo.course

    const lastSession = await db.classSession.findFirst({
      where: { courseId: courseId },
      orderBy: { endTime: "desc" },
    })

    let startFromDate: Date

    if (lastSession) {
      startFromDate = addMinutes(new Date(lastSession.endTime), 10)
    } else {
      startFromDate = addMinutes(new Date(), 60)
    }

    if (startFromDate.getHours() >= 16) {
      startFromDate = addDays(startFromDate, 1)
      startFromDate = setHours(setMinutes(startFromDate, 0), CONFIG.START_HOUR)
    }

    const teacherBusySessions = await db.classSession.findMany({
      where: {
        instructorId: teacherId,
        startTime: { gte: startFromDate },
      },
      select: { startTime: true, endTime: true },
    })

    const busySlots = teacherBusySessions.map((s) => ({
      start: s.startTime,
      end: s.endTime,
    }))

    const nextStartTime = findNextAvailableSlot(startFromDate, durationMinutes, busySlots)
    const nextEndTime = addMinutes(nextStartTime, durationMinutes)

    let sessionType: ClassType = ClassType.LECTURE
    if (lesson?.type === LessonType.ASSIGNMENT) {
      sessionType = ClassType.PRACTICE
    }

    const newSession = await db.classSession.create({
      data: {
        title: title,
        startTime: nextStartTime,
        endTime: nextEndTime,
        courseId: courseId,
        moduleId: moduleId,
        instructorId: teacherId,
        type: sessionType,
        location: "Online",
      },
    })

    const enrollments = await db.enrollment.findMany({
      where: { courseId: courseId },
      select: { studentId: true },
    })

    if (enrollments.length > 0) {
      await db.attendance.createMany({
        data: enrollments.map((e) => ({
          userId: e.studentId,
          classSessionId: newSession.id,
          status: AttendanceStatus.ABSENT,
        })),
      })
    }
  } catch (error) {
    console.error("[Auto-Schedule Error]:", error)
  }
}
