import { addDays, addMinutes, getDay, setHours, setMinutes } from "date-fns"

const CONFIG = {
  SESSION_DURATION: 120,
  SLOTS: [
    { h: 8, m: 0 },
    { h: 13, m: 30 },
  ],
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

export const SchedulerService = {
  isSlotBusy: (date: Date, busyDates: Date[]) => {
    return busyDates.some((busy) => Math.abs(busy.getTime() - date.getTime()) < 60 * 60 * 1000)
  },

  findNextAvailableSlot: (startDate: Date, busyDates: Date[]): Date => {
    let checkDate = new Date(startDate)
    const slotFound = false

    while (!slotFound) {
      const day = getDay(checkDate)
      if (day === 0 || day === 6) {
        checkDate = addDays(checkDate, 1)
        checkDate = setHours(setMinutes(checkDate, CONFIG.SLOTS[0].m), CONFIG.SLOTS[0].h)
        continue
      }

      const morningSlot = setHours(setMinutes(checkDate, CONFIG.SLOTS[0].m), CONFIG.SLOTS[0].h)
      if (morningSlot >= startDate && !SchedulerService.isSlotBusy(morningSlot, busyDates)) {
        return morningSlot
      }

      const afternoonSlot = setHours(setMinutes(checkDate, CONFIG.SLOTS[1].m), CONFIG.SLOTS[1].h)
      if (afternoonSlot >= startDate && !SchedulerService.isSlotBusy(afternoonSlot, busyDates)) {
        return afternoonSlot
      }

      checkDate = addDays(checkDate, 1)
      checkDate = setHours(setMinutes(checkDate, CONFIG.SLOTS[0].m), CONFIG.SLOTS[0].h)
    }
    return checkDate
  },

  generateSchedule: (lessons: LessonInput[], startFromDate: Date, busyDates: Date[]) => {
    const sessions: ScheduledSession[] = []

    let currentSessionLessons: LessonInput[] = []
    let currentDuration = 0
    let currentDate = SchedulerService.findNextAvailableSlot(startFromDate, busyDates)

    for (const lesson of lessons) {
      const lessonTime = lesson.duration || 45

      if (currentDuration + lessonTime > CONFIG.SESSION_DURATION) {
        if (currentSessionLessons.length > 0) {
          sessions.push({
            startTime: currentDate,
            endTime: addMinutes(currentDate, currentDuration),
            lessons: [...currentSessionLessons],
            moduleId: currentSessionLessons[0]?.moduleId || "",
          })
          busyDates.push(currentDate)
        }

        currentDuration = 0
        currentSessionLessons = []
        currentDate = SchedulerService.findNextAvailableSlot(addMinutes(currentDate, 1), busyDates)
      }

      currentSessionLessons.push(lesson)
      currentDuration += lessonTime
    }

    if (currentSessionLessons.length > 0) {
      sessions.push({
        startTime: currentDate,
        endTime: addMinutes(currentDate, currentDuration),
        lessons: [...currentSessionLessons],
        moduleId: currentSessionLessons[0]?.moduleId || "",
      })
    }

    let examDate = addDays(currentDate, CONFIG.EXAM_GAP_DAYS)
    while (getDay(examDate) === 0 || getDay(examDate) === 6) {
      examDate = addDays(examDate, 1)
    }

    examDate = setHours(setMinutes(examDate, CONFIG.SLOTS[0].m), CONFIG.SLOTS[0].h)

    return { sessions, examDate }
  },
}
