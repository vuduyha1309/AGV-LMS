import { addDays, addMinutes, getDay, isAfter, setHours, setMinutes } from "date-fns"

const CONFIG = {
  SESSION_MAX_DURATION: 120,
  START_HOUR: 8,
  END_HOUR: 22,
  TIME_STEP: 30,
  EXAM_GAP_DAYS: 7,
}

export interface LessonInput {
  id: string
  title: string
  duration: number | null
  moduleId: string
}

export interface ScheduledSession {
  startTime: Date
  endTime: Date
  lessons: LessonInput[]
  moduleId: string
}

interface BusySlot {
  start: Date
  end: Date
}

export const SchedulerService = {
  isSlotBusy: (candidateStart: Date, busySlots: BusySlot[]) => {
    const candidateEnd = addMinutes(candidateStart, CONFIG.SESSION_MAX_DURATION)

    return busySlots.some((slot) => {
      return candidateStart < slot.end && candidateEnd > slot.start
    })
  },

  findNextAvailableSlot: (startFromDate: Date, busySlots: BusySlot[]): Date => {
    let checkDate = new Date(startFromDate)

    const minutes = checkDate.getMinutes()
    const remainder = minutes % CONFIG.TIME_STEP
    if (remainder !== 0) {
      checkDate = addMinutes(checkDate, CONFIG.TIME_STEP - remainder)
    }

    const slotFound = false

    while (!slotFound) {
      const day = getDay(checkDate)
      if (day === 0 || day === 6) {
        checkDate = addDays(checkDate, 1)
        checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
        continue
      }

      const currentHour = checkDate.getHours()

      if (currentHour < CONFIG.START_HOUR) {
        checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
      }

      const expectedEndTime = addMinutes(checkDate, CONFIG.SESSION_MAX_DURATION)
      const limitTime = setHours(setMinutes(checkDate, 0), CONFIG.END_HOUR)

      if (isAfter(expectedEndTime, limitTime)) {
        checkDate = addDays(checkDate, 1)
        checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
        continue
      }

      if (!SchedulerService.isSlotBusy(checkDate, busySlots)) {
        return checkDate
      }

      checkDate = addMinutes(checkDate, CONFIG.TIME_STEP)
    }

    return checkDate
  },

  generateSchedule: (
    lessons: LessonInput[],
    startFromDate: Date,
    existingBusySlots: BusySlot[]
  ) => {
    const sessions: ScheduledSession[] = []
    const busySlots = [...existingBusySlots]

    let currentSessionLessons: LessonInput[] = []
    let currentDuration = 0

    let currentDate = SchedulerService.findNextAvailableSlot(startFromDate, busySlots)

    for (const lesson of lessons) {
      const lessonTime = lesson.duration || 45

      if (currentDuration + lessonTime > CONFIG.SESSION_MAX_DURATION) {
        if (currentSessionLessons.length > 0) {
          const sessionEndTime = addMinutes(currentDate, currentDuration)

          sessions.push({
            startTime: currentDate,
            endTime: sessionEndTime,
            lessons: [...currentSessionLessons],
            moduleId: currentSessionLessons[0]?.moduleId || "",
          })

          busySlots.push({ start: currentDate, end: sessionEndTime })
        }

        currentDuration = 0
        currentSessionLessons = []

        const nextStartMin = addMinutes(currentDate, CONFIG.SESSION_MAX_DURATION + 15)
        currentDate = SchedulerService.findNextAvailableSlot(nextStartMin, busySlots)
      }

      currentSessionLessons.push(lesson)
      currentDuration += lessonTime
    }

    if (currentSessionLessons.length > 0) {
      const sessionEndTime = addMinutes(currentDate, currentDuration)
      sessions.push({
        startTime: currentDate,
        endTime: sessionEndTime,
        lessons: [...currentSessionLessons],
        moduleId: currentSessionLessons[0]?.moduleId || "",
      })
      busySlots.push({ start: currentDate, end: sessionEndTime })
    }

    let examDate = addDays(currentDate, CONFIG.EXAM_GAP_DAYS)
    while (getDay(examDate) === 0 || getDay(examDate) === 6) {
      examDate = addDays(examDate, 1)
    }
    examDate = setHours(setMinutes(examDate, 0), CONFIG.START_HOUR)

    return { sessions, examDate }
  },
}
