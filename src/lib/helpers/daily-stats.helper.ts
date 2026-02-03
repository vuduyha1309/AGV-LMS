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

export const calculateScheduleDiff = (
  completedDate: Date,
  scheduledDate: Date | undefined
): number => {
  if (!scheduledDate) return 0
  return differenceInCalendarDays(completedDate, scheduledDate)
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

// --- 3. DATA PROCESSORS ---

export const processCompletedLessons = async (
  userId: string,
  range: { start: Date; end: Date },
  scheduledSessions: AttendanceInput[]
): Promise<LessonProgressStat[]> => {
  const completedProgress = await db.userProgress.findMany({
    where: {
      studentId: userId,
      isCompleted: true,
      completedAt: { gte: range.start, lte: range.end },
    },
    include: {
      lesson: {
        select: {
          title: true,
          module: {
            select: {
              courseId: true,
              course: { select: { teacherId: true } },
            },
          },
        },
      },
    },
  })

  return completedProgress.map((p) => {
    const courseId = p.lesson.module.courseId

    const matchedSession = scheduledSessions.find((s) => s.classSession?.courseId === courseId)

    const scheduledDate = matchedSession?.classSession?.startTime
    const completedDate = p.completedAt || new Date()

    const diff = calculateScheduleDiff(completedDate, scheduledDate)

    const lateDays = diff > 0 ? diff : 0
    const earlyDays = diff < 0 ? Math.abs(diff) : 0

    return {
      id: p.lessonId,
      title: p.lesson.title,
      courseId: courseId,
      teacherId: p.lesson.module.course.teacherId,
      completedAt: completedDate.toISOString(),
      isScheduledToday: !!matchedSession,
      lateDays: lateDays,
      earlyDays: earlyDays,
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
  if (typeof checklist === "object" && checklist !== null) {
    return checklist as ChecklistState
  }
  return DEFAULT_CHECKLIST
}
