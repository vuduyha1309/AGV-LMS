import {
  BusySlot,
  LessonInput,
  ScheduledSession,
  ScheduleResult,
} from "@/lib/types/scheduler.types"
import { addDays, addMinutes, getDay, isAfter, setHours, setMinutes } from "date-fns"

const CONFIG = {
  START_HOUR: 8,
  END_HOUR: 22,
  TIME_STEP: 30,
  BREAK_TIME: 15,
}

export const SchedulerService = {
  isSlotBusy: (candidateStart: Date, duration: number, busySlots: BusySlot[]): boolean => {
    const candidateEnd = addMinutes(candidateStart, duration)
    return busySlots.some((slot) => {
      return candidateStart < slot.end && candidateEnd > slot.start
    })
  },

  findNextAvailableSlot: (startFromDate: Date, duration: number, busySlots: BusySlot[]): Date => {
    let checkDate = new Date(startFromDate)

    const minutes = checkDate.getMinutes()
    const remainder = minutes % CONFIG.TIME_STEP
    if (remainder !== 0) {
      checkDate = addMinutes(checkDate, CONFIG.TIME_STEP - remainder)
    }

    // eslint-disable-next-line no-constant-condition
    while (true) {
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

      const expectedEndTime = addMinutes(checkDate, duration)
      const limitTime = setHours(setMinutes(checkDate, 0), CONFIG.END_HOUR)

      if (isAfter(expectedEndTime, limitTime)) {
        checkDate = addDays(checkDate, 1)
        checkDate = setHours(setMinutes(checkDate, 0), CONFIG.START_HOUR)
        continue
      }

      if (!SchedulerService.isSlotBusy(checkDate, duration, busySlots)) {
        return checkDate
      }

      checkDate = addMinutes(checkDate, CONFIG.TIME_STEP)
    }
  },

  generateSchedule: (
    lessons: LessonInput[],
    startFromDate: Date,
    existingBusySlots: BusySlot[]
  ): Omit<ScheduleResult, "examDate"> => {
    // Trả về sessions thôi
    const sessions: ScheduledSession[] = []
    const busySlots = [...existingBusySlots]

    let searchPointer = new Date(startFromDate)

    for (const lesson of lessons) {
      const lessonDuration = lesson.duration || 45

      const startTime = SchedulerService.findNextAvailableSlot(
        searchPointer,
        lessonDuration,
        busySlots
      )

      const endTime = addMinutes(startTime, lessonDuration)

      sessions.push({
        startTime: startTime,
        endTime: endTime,
        lessons: [lesson],
        moduleId: lesson.moduleId,
      })

      busySlots.push({ start: startTime, end: endTime })
      searchPointer = addMinutes(endTime, CONFIG.BREAK_TIME)
    }

    return { sessions }
  },
}
