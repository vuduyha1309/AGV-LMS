import {
  calculateLateDays,
  checkIsScheduledToday,
  formatGradedAssignment,
  formatSubmittedAssignment,
} from "@/lib/helpers/daily-stats.helper"
import { LessonProgressStat } from "@/lib/types/daily-stats.types"
import { AssignmentStat, ChecklistState } from "@/lib/types/report.types"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const GetDailyStatsSchema = z.object({
  date: z.date(),
})

const DEFAULT_CHECKLIST: ChecklistState = {
  attendance: false,
  assignment: false,
  study: false,
  participation: false,
}

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetDailyStatsSchema),
  async ({ date }, ctx) => {
    const userId = ctx.session.userId

    // 1. Setup Time Range
    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)

    // 2. Fetch Scheduled Sessions
    const scheduledSessions = await db.attendance.findMany({
      where: {
        userId,
        classSession: { startTime: { gte: startOfDay, lte: endOfDay } },
      },
      include: {
        classSession: {
          include: { course: { select: { id: true, teacherId: true } } },
        },
      },
    })
    const scheduledCount = scheduledSessions.length

    // 3. Fetch Completed Lessons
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

        const lateDays = calculateLateDays(completedDate, lastScheduledSession?.startTime)
        const isScheduledToday = checkIsScheduledToday(courseId, scheduledSessions)

        return {
          id: p.lessonId,
          title: p.lesson.title,
          courseId: courseId,
          teacherId: p.lesson.module.course.teacherId,
          completedAt: completedDate.toISOString(),
          isScheduledToday,
          lateDays,
        }
      })
    )

    // 4. Fetch & Format Assignments
    const submittedAssignments = await db.submission.findMany({
      where: { studentId: userId, submittedAt: { gte: startOfDay, lte: endOfDay } },
      include: {
        assignment: {
          include: { lessons: { include: { module: { include: { course: true } } } } },
        },
      },
    })

    const gradedAssignments = await db.submission.findMany({
      where: {
        studentId: userId,
        status: "GRADED",
        gradedAt: { gte: startOfDay, lte: endOfDay },
      },
      include: {
        assignment: {
          include: { lessons: { include: { module: { include: { course: true } } } } },
        },
      },
    })

    const submittedData = submittedAssignments.map(formatSubmittedAssignment) as AssignmentStat[]
    const gradedData = gradedAssignments.map(formatGradedAssignment) as AssignmentStat[]

    // 5. Check Existing Report
    const existingReport = await db.dailyReport.findFirst({
      where: { studentId: userId, date: { gte: startOfDay, lte: endOfDay } },
    })

    let safeChecklist: ChecklistState = DEFAULT_CHECKLIST
    if (existingReport?.checklist && typeof existingReport.checklist === "object") {
      safeChecklist = existingReport.checklist as unknown as ChecklistState
    }

    // 6. Return Result
    return {
      stats: {
        scheduledCount,
        completedLessons: completedLessonsData,
        submittedAssignments: submittedData,
        gradedAssignments: gradedData,
      },
      checklist: safeChecklist,
      summary: existingReport?.note || "",
      mood: "NEUTRAL",
      existingReport,
    }
  }
)
