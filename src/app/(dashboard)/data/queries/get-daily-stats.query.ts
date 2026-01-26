import { AssignmentStat, LessonProgressStat } from "@/lib/types/report.types"
import { resolver } from "@blitzjs/rpc"
import { differenceInCalendarDays } from "date-fns"
import db from "db"
import { z } from "zod"

const GetDailyStatsSchema = z.object({
  date: z.date(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetDailyStatsSchema),
  async ({ date }, ctx) => {
    const userId = ctx.session.userId
    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)
    const scheduledSessions = await db.attendance.findMany({
      where: {
        userId,
        classSession: { startTime: { gte: startOfDay, lte: endOfDay } },
      },
      include: {
        classSession: { include: { course: { select: { id: true, teacherId: true } } } },
      },
    })
    const scheduledCount = scheduledSessions.length

    const completedProgress = await db.userProgress.findMany({
      where: {
        studentId: userId,
        isCompleted: true,
        completedAt: { gte: startOfDay, lte: endOfDay },
      },
      include: {
        lesson: { include: { module: { include: { course: true } } } },
      },
    })

    const completedLessonsData: LessonProgressStat[] = await Promise.all(
      completedProgress.map(async (p) => {
        const completedDate = p.completedAt || new Date()
        const courseId = p.lesson.module.courseId

        const lastScheduledSession = await db.classSession.findFirst({
          where: {
            courseId: courseId,
            startTime: { lt: startOfDay },
            attendances: { some: { userId } },
          },
          orderBy: { startTime: "desc" },
        })

        let lateDays = 0
        if (lastScheduledSession) {
          const diff = differenceInCalendarDays(completedDate, lastScheduledSession.startTime)
          if (diff > 0) lateDays = diff
        }

        return {
          id: p.lessonId,
          title: p.lesson.title,
          courseId: courseId,
          teacherId: p.lesson.module.course.teacherId,
          completedAt: completedDate.toISOString(),
          isScheduledToday: scheduledSessions.some((s) => s.classSession?.courseId === courseId),
          lateDays,
        }
      })
    )

    const submittedAssignments = await db.submission.findMany({
      where: { studentId: userId, submittedAt: { gte: startOfDay, lte: endOfDay } },
      include: {
        assignment: {
          include: { lessons: { include: { module: { include: { course: true } } } } },
        },
      },
    })

    const submittedData: AssignmentStat[] = submittedAssignments.map((s) => {
      const linkedLesson = s.assignment.lessons[0]
      const course = linkedLesson?.module.course
      return {
        id: s.assignmentId,
        title: s.assignment.title || "Bài tập",
        score: s.score,
        maxScore: s.assignment.maxScore,
        courseId: course?.id || "",
        teacherId: course?.teacherId || s.assignment.createdBy,
        submittedAt: s.submittedAt.toISOString(),
      }
    })

    const gradedAssignments = await db.submission.findMany({
      where: { studentId: userId, status: "GRADED", gradedAt: { gte: startOfDay, lte: endOfDay } },
      include: {
        assignment: {
          include: { lessons: { include: { module: { include: { course: true } } } } },
        },
      },
    })

    const gradedData: AssignmentStat[] = gradedAssignments.map((s) => {
      const linkedLesson = s.assignment.lessons[0]
      const course = linkedLesson?.module.course
      return {
        id: s.assignmentId,
        title: s.assignment.title || "Bài tập",
        score: s.score,
        maxScore: s.assignment.maxScore,
        courseId: course?.id || "",
        teacherId: course?.teacherId || s.assignment.createdBy,
        gradedAt: s.gradedAt?.toISOString(),
      }
    })

    const existingReport = await db.dailyReport.findFirst({
      where: { studentId: userId, date: { gte: startOfDay, lte: endOfDay } },
    })

    return {
      stats: {
        scheduledCount,
        completedLessons: completedLessonsData,
        submittedAssignments: submittedData,
        gradedAssignments: gradedData,
      },
      existingReport,
    }
  }
)
