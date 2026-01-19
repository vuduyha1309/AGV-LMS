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
    const studentName = s.attendances[0]?.user.name || "Sinh viên"

    return {
      id: s.id,
      title: s.title,
      subTitle: `${s.course.title} • SV: ${studentName}`,
      startTime: s.startTime,
      endTime: s.endTime,
      location: s.location || "Online",
      instructor: "Tôi (Giáo viên)",
      type: s.type,
    }
  })

  const exams = examSessions.map((e) => {
    const studentName = e.attendances[0]?.user.name || "Sinh viên"

    return {
      id: e.id,
      title: e.title,
      subTitle: `${e.course.title} • SV: ${studentName}`,
      startTime: e.startTime,
      endTime: e.endTime,
      location: e.location || "Phòng thi",
      duration: `${Math.floor((e.endTime.getTime() - e.startTime.getTime()) / 60000)} phút`,
      type: e.type,
    }
  })

  return { schedules, exams }
})
