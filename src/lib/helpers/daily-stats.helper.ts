import {
  AssignmentStat,
  AttendanceInput,
  LessonProgressStat,
  SubmissionInput,
} from "@/lib/types/daily-stats.types"
import { ChecklistState } from "@/lib/types/report.types"
import { differenceInCalendarDays } from "date-fns"
import db from "db"

// --- 1. CONSTANTS ---
export const DEFAULT_CHECKLIST: ChecklistState = {
  attendance: false,
  assignment: false,
  study: false,
  participation: false,
}

// --- 2. DATE HELPERS ---
export const getDailyDateRange = (date: Date) => {
  const startOfDay = new Date(date)
  startOfDay.setHours(0, 0, 0, 0)
  const endOfDay = new Date(date)
  endOfDay.setHours(23, 59, 59, 999)
  return { startOfDay, endOfDay }
}

export const calculateLateDays = (completedDate: Date, scheduledDate: Date | undefined): number => {
  if (!scheduledDate) return 0
  const diff = differenceInCalendarDays(completedDate, scheduledDate)
  return diff > 0 ? diff : 0
}

export const checkIsScheduledToday = (
  courseId: string,
  todaysSessions: AttendanceInput[]
): boolean => {
  return todaysSessions.some((s) => s.classSession?.courseId === courseId)
}

export const processCompletedLessons = async (
  userId: string,
  range: { start: Date; end: Date },
  todaysSessions: AttendanceInput[]
): Promise<LessonProgressStat[]> => {
  // A. Fetch Progress
  const completedProgress = await db.userProgress.findMany({
    where: {
      studentId: userId,
      isCompleted: true,
      completedAt: { gte: range.start, lte: range.end },
    },
    include: {
      lesson: { include: { module: { include: { course: true } } } },
    },
  })

  if (completedProgress.length === 0) return []

  // B. Optimize Query
  const relevantCourseIds = Array.from(
    new Set(completedProgress.map((p) => p.lesson.module.courseId))
  )

  const pastSessions = await db.classSession.findMany({
    where: {
      courseId: { in: relevantCourseIds },
      startTime: { lt: range.start },
      attendances: { some: { userId } },
    },
    orderBy: { startTime: "desc" },
    select: { id: true, startTime: true, courseId: true },
  })

  // C. Map Data
  return completedProgress.map((p) => {
    const completedDate = p.completedAt || new Date()
    const courseId = p.lesson.module.courseId
    const lastSession = pastSessions.find((s) => s.courseId === courseId)

    return {
      id: p.lessonId,
      title: p.lesson.title,
      courseId: courseId,
      teacherId: p.lesson.module.course.teacherId,
      completedAt: completedDate.toISOString(),
      isScheduledToday: checkIsScheduledToday(courseId, todaysSessions),
      lateDays: calculateLateDays(completedDate, lastSession?.startTime),
    }
  })
}

// --- 4. FORMATTERS ---

export const formatSubmittedAssignment = (submission: SubmissionInput): AssignmentStat => {
  const linkedLesson = submission.assignment.lessons[0]
  const course = linkedLesson?.module.course

  return {
    id: submission.assignmentId,
    title: submission.assignment.title || "Bài tập",
    score: submission.score,
    maxScore: submission.assignment.maxScore,
    courseId: course?.id || "",
    teacherId: course?.teacherId || submission.assignment.createdBy,
    submittedAt: submission.submittedAt.toISOString(),
    status: submission.status,
  }
}

export const formatGradedAssignment = (submission: SubmissionInput): AssignmentStat => {
  const linkedLesson = submission.assignment.lessons[0]
  const course = linkedLesson?.module.course

  return {
    id: submission.assignmentId,
    title: submission.assignment.title || "Bài tập",
    score: submission.score,
    maxScore: submission.assignment.maxScore,
    courseId: course?.id || "",
    teacherId: course?.teacherId || submission.assignment.createdBy,
    gradedAt: submission.gradedAt?.toISOString(),
    status: submission.status,
  }
}

export const getSafeChecklist = (checklist: unknown): ChecklistState => {
  if (checklist && typeof checklist === "object") {
    return checklist as ChecklistState
  }
  return DEFAULT_CHECKLIST
}
