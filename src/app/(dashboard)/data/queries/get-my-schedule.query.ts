import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const userId = ctx.session.userId

  const attendances = await db.attendance.findMany({
    where: { userId: userId },
    include: {
      classSession: {
        include: {
          course: { select: { title: true } },
          instructor: { select: { name: true } },
        },
      },
      examSession: {
        include: {
          course: { select: { title: true } },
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
        // 👇 ĐỔI Ở ĐÂY: Lấy tên Buổi học làm tiêu đề chính
        title: s.title,
        // 👇 Đưa tên Khóa học xuống làm phụ đề
        subTitle: s.course.title,

        startTime: s.startTime,
        endTime: s.endTime,
        location: s.location || "Phòng học trực tuyến",
        instructor: s.instructor?.name || "Giảng viên",
        type: s.type,
      },
    ]
  })

  const exams = attendances.flatMap((a) => {
    const e = a.examSession
    if (!e) return []

    return [
      {
        id: e.id,
        title: e.title,
        subTitle: e.course.title,

        startTime: e.startTime,
        endTime: e.endTime,
        location: e.location || "Phòng thi",
        duration: `${Math.floor((e.endTime.getTime() - e.startTime.getTime()) / 60000)} phút`,
        type: e.type,
      },
    ]
  })

  return { schedules, exams }
})
