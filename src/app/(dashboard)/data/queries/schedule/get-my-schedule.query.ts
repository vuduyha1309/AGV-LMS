import { SCHEDULE_DEFAULTS } from "@/lib/constants/schedule.constants"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const userId = ctx.session.userId

  const attendances = await db.attendance.findMany({
    where: { userId: userId },
    include: {
      classSession: {
        include: {
          course: { select: { id: true, title: true } },
          instructor: { select: { name: true } },
        },
      },
      examSession: {
        include: {
          course: { select: { id: true, title: true } },
        },
      },
    },
    orderBy: [{ classSession: { startTime: "asc" } }, { examSession: { startTime: "asc" } }],
  })

  const schedules = attendances.flatMap((a) => {
    const s = a.classSession
    if (!s) return []

    return [
      {
        id: s.id,
        title: s.title,
        subTitle: s.course.title,
        startTime: s.startTime,
        endTime: s.endTime,
        location: s.location || SCHEDULE_DEFAULTS.LOCATION_CLASS,
        instructor: s.instructor?.name || SCHEDULE_DEFAULTS.INSTRUCTOR,
        type: s.type,
        courseId: s.course.id,
      },
    ]
  })

  const exams = attendances.flatMap((a) => {
    const e = a.examSession
    if (!e) return []

    const durationMinutes = Math.floor((e.endTime.getTime() - e.startTime.getTime()) / 60000)

    return [
      {
        id: e.id,
        title: e.title,
        subTitle: e.course.title,
        startTime: e.startTime,
        endTime: e.endTime,
        location: e.location || SCHEDULE_DEFAULTS.LOCATION_EXAM,
        duration: `${durationMinutes}${SCHEDULE_DEFAULTS.DURATION_SUFFIX}`,
        type: e.type,
        courseId: e.course.id,
      },
    ]
  })

  schedules.sort((a, b) => {
    const dateA = new Date(a.startTime).setHours(0, 0, 0, 0)
    const dateB = new Date(b.startTime).setHours(0, 0, 0, 0)
    if (dateA !== dateB) {
      return dateA - dateB
    }

    if (a.courseId !== b.courseId) {
      return a.subTitle.localeCompare(b.subTitle)
    }
    return new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  })
  return { schedules, exams }
})
