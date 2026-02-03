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

    if (day === 0) {
      checkDate = addDays(checkDate, 1)
      checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
      continue
    }

    if (hour >= CONFIG.END_HOUR) {
      checkDate = addDays(checkDate, 1)
      checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
      continue
    }

    if (hour < CONFIG.START_HOUR) {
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
  insertPoint: Date,
  shiftDuration: number,
  teacherBusySlots: { start: Date; end: Date }[]
) => {
  const futureSessions = await db.attendance.findMany({
    where: {
      userId: studentId,
      classSession: {
        startTime: { gte: insertPoint },
      },
    },
    include: { classSession: true },
    orderBy: { classSession: { startTime: "asc" } },
  })

  if (futureSessions.length === 0) return

  let pointer = addMinutes(insertPoint, shiftDuration)

  for (const record of futureSessions) {
    const session = record.classSession
    if (!session) continue

    const duration = (session.endTime.getTime() - session.startTime.getTime()) / 60000

    const newStart = findNextAvailableSlot(pointer, duration, teacherBusySlots)
    const newEnd = addMinutes(newStart, duration)

    await db.classSession.update({
      where: { id: session.id },
      data: {
        startTime: newStart,
        endTime: newEnd,
      },
    })

    pointer = newEnd
  }
}

export const getStudentLatestAvailableSlot = async (
  studentId: string,
  courseId: string
): Promise<{ date: Date; mode: "APPEND" | "INSERT" }> => {
  const now = new Date()

  const lastSessionOfCourse = await db.attendance.findFirst({
    where: { userId: studentId, classSession: { courseId: courseId } },
    include: { classSession: true },
    orderBy: { classSession: { endTime: "desc" } },
  })

  const lastSessionGlobal = await db.attendance.findFirst({
    where: { userId: studentId },
    include: { classSession: true },
    orderBy: { classSession: { endTime: "desc" } },
  })

  let startTime = now
  let mode: "APPEND" | "INSERT" = "APPEND"

  if (lastSessionOfCourse?.classSession?.endTime) {
    const courseEnd = new Date(lastSessionOfCourse.classSession.endTime)

    if (lastSessionGlobal?.classSession?.endTime) {
      const globalEnd = new Date(lastSessionGlobal.classSession.endTime)
      if (courseEnd < globalEnd) {
        mode = "INSERT"
      }
    }

    if (courseEnd > now) startTime = courseEnd
  } else if (lastSessionGlobal?.classSession?.endTime) {
    const globalEnd = new Date(lastSessionGlobal.classSession.endTime)
    if (globalEnd > now) startTime = globalEnd
  }

  const currentHour = getHours(startTime)
  if (currentHour >= CONFIG.CUTOFF_HOUR) {
    let nextDay = addDays(startTime, 1)
    nextDay = setHours(setMinutes(nextDay, 0), CONFIG.START_HOUR)
    return { date: nextDay, mode }
  } else {
    const minutes = startTime.getMinutes()
    const remainder = minutes % CONFIG.TIME_STEP
    if (remainder !== 0) {
      startTime = addMinutes(startTime, CONFIG.TIME_STEP - remainder)
    }
    return { date: startTime, mode }
  }
}

export const appendSchedule = async (
  studentId: string,
  courseId: string,
  lessons: {
    id: string
    title: string
    duration: number | null
    moduleId: string
    type: LessonType
  }[]
) => {
  const course = await db.course.findUnique({ where: { id: courseId } })
  if (!course) throw new Error("Course not found")
  const teacherId = course.teacherId

  const { date: startFromDate, mode } = await getStudentLatestAvailableSlot(studentId, courseId)

  let pointer = new Date(startFromDate)

  const teacherBusySessions = await db.classSession.findMany({
    where: {
      instructorId: teacherId,
      startTime: { gte: startFromDate },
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

    // Lưu vào DB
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
