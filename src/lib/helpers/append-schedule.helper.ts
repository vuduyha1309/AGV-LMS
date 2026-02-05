import { ClassType, LessonType } from "@prisma/client"
import { addDays, addMinutes, getDay, getHours, setHours, setMinutes } from "date-fns"
import db from "db"

const CONFIG = {
  START_HOUR: 8,
  END_HOUR: 17,
  CUTOFF_HOUR: 16,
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
    const hour = getHours(checkDate)

    if (day === 0 || day === 6) {
      const daysToAdd = day === 6 ? 2 : 1

      checkDate = addDays(checkDate, daysToAdd)
      checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
      continue
    }

    if (hour < CONFIG.START_HOUR) {
      checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
      continue
    }

    if (hour >= CONFIG.CUTOFF_HOUR) {
      checkDate = addDays(checkDate, 1)
      checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
      continue
    }

    if (!isSlotBusy(checkDate, duration, busySlots)) {
      return checkDate
    }

    checkDate = addMinutes(checkDate, CONFIG.TIME_STEP)
  }

  return checkDate
}

const shiftFutureSessions = async (
  studentId: string,
  fromDate: Date,
  minutesToShift: number,
  busySlots: { start: Date; end: Date }[]
) => {
  const futureSessions = await db.classSession.findMany({
    where: {
      attendances: { some: { userId: studentId } },
      startTime: { gte: fromDate },
    },
    orderBy: { startTime: "asc" },
  })

  for (const session of futureSessions) {
    const duration = (session.endTime.getTime() - session.startTime.getTime()) / (1000 * 60)

    const tentativeStart = addMinutes(session.startTime, minutesToShift)
    const newStartTime = findNextAvailableSlot(tentativeStart, duration, busySlots)
    const newEndTime = addMinutes(newStartTime, duration)

    await db.classSession.update({
      where: { id: session.id },
      data: {
        startTime: newStartTime,
        endTime: newEndTime,
      },
    })
  }
}

interface LessonItem {
  id: string
  title: string
  duration?: number
  moduleId: string
  type: LessonType
}

export const appendSchedule = async (
  studentId: string,
  courseId: string,
  lessons: LessonItem[],
  mode: "APPEND" | "INSERT" = "APPEND"
) => {
  const course = await db.course.findUnique({
    where: { id: courseId },
    select: { teacherId: true },
  })
  if (!course) return

  const teacherId = course.teacherId

  let pointer = new Date()

  if (mode === "APPEND") {
    const lastSession = await db.classSession.findFirst({
      where: {
        courseId: courseId,
        attendances: { some: { userId: studentId } },
      },
      orderBy: { endTime: "desc" },
    })

    if (lastSession) {
      const now = new Date()
      if (lastSession.endTime > now) {
        pointer = lastSession.endTime
      } else {
        pointer = now
      }
    }
  }

  const teacherBusySessions = await db.classSession.findMany({
    where: {
      instructorId: teacherId,
      startTime: { gte: pointer },
    },
    select: { startTime: true, endTime: true },
  })

  const teacherBusySlots = teacherBusySessions.map((s) => ({
    start: s.startTime,
    end: s.endTime,
  }))

  if (mode === "INSERT") {
    const totalDurationToInsert = lessons.reduce((acc, l) => acc + (l.duration || 45), 0)
    await shiftFutureSessions(studentId, pointer, totalDurationToInsert, teacherBusySlots)
  }

  for (const lesson of lessons) {
    const durationMinutes = lesson.duration || 45
    const title = lesson.title

    const nextStartTime = findNextAvailableSlot(pointer, durationMinutes, teacherBusySlots)
    const nextEndTime = addMinutes(nextStartTime, durationMinutes)

    let sessionType: ClassType = ClassType.LECTURE
    if (lesson.type === LessonType.ASSIGNMENT) {
      sessionType = ClassType.PRACTICE
    }

    const newSession = await db.classSession.create({
      data: {
        title: title,
        startTime: nextStartTime,
        endTime: nextEndTime,
        courseId: courseId,
        moduleId: lesson.moduleId,
        instructorId: teacherId,
        type: sessionType,
        location: "Online",
      },
    })

    await db.attendance.create({
      data: {
        userId: studentId,
        classSessionId: newSession.id,
        status: "PRESENT",
      },
    })

    pointer = nextEndTime
  }
}

export const appendScheduleForNewLesson = async (
  lessonId: string,
  moduleId: string,
  title: string,
  duration: number
) => {
  const lesson = await db.lesson.findUnique({
    where: { id: lessonId },
    select: {
      type: true,
      module: {
        select: { courseId: true },
      },
    },
  })

  if (!lesson || !lesson.module) return

  const courseId = lesson.module.courseId
  const type = lesson.type

  const enrollments = await db.enrollment.findMany({
    where: { courseId: courseId },
    select: { studentId: true },
  })

  for (const enrollment of enrollments) {
    await appendSchedule(
      enrollment.studentId,
      courseId,
      [
        {
          id: lessonId,
          title: title,
          duration: duration,
          moduleId: moduleId,
          type: type,
        },
      ],
      "APPEND"
    )
  }
}
