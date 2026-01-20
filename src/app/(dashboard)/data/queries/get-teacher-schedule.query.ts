import { SCHEDULE_DEFAULTS } from "@/lib/constants/schedule.constants"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const teacherId = ctx.session.userId

  const classSessions = await db.classSession.findMany({
    where: {
      instructorId: teacherId,
    },
    include: {
      course: { select: { title: true } },
      attendances: {
        include: {
          user: { select: { name: true, email: true } },
        },
      },
    },
    orderBy: { startTime: "asc" },
  })

  const examSessions = await db.examSession.findMany({
    where: {
      course: { teacherId: teacherId },
    },
    include: {
      course: { select: { title: true } },
      attendances: {
        include: {
          user: { select: { name: true, email: true } },
        },
      },
    },
    orderBy: { startTime: "asc" },
  })

  const schedules = classSessions.map((s) => {
    const studentName = s.attendances[0]?.user.name || SCHEDULE_DEFAULTS.STUDENT_FALLBACK

    return {
      id: s.id,
      title: s.title,
      subTitle: `${s.course.title} • SV: ${studentName}`,
      startTime: s.startTime,
      endTime: s.endTime,
      location: s.location || SCHEDULE_DEFAULTS.LOCATION_ONLINE,
      instructor: SCHEDULE_DEFAULTS.TEACHER_SELF,
      type: s.type,
    }
  })

  const exams = examSessions.map((e) => {
    const studentName = e.attendances[0]?.user.name || SCHEDULE_DEFAULTS.STUDENT_FALLBACK

    const durationMinutes = Math.floor((e.endTime.getTime() - e.startTime.getTime()) / 60000)

    return {
      id: e.id,
      title: e.title,
      subTitle: `${e.course.title} • SV: ${studentName}`,
      startTime: e.startTime,
      endTime: e.endTime,
      location: e.location || SCHEDULE_DEFAULTS.LOCATION_EXAM,
      duration: `${durationMinutes}${SCHEDULE_DEFAULTS.DURATION_SUFFIX}`,
      type: e.type,
    }
  })

  return { schedules, exams }
})
