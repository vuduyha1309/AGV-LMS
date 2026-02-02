import {
  AssignmentStat,
  AttendanceInput,
  ChecklistState,
  LessonProgressStat,
  SubmissionInput,
} from "@/lib/types/report.types"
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

export const calculateEarlyDays = (
  completedDate: Date,
  scheduledDate: Date | undefined
): number => {
  if (!scheduledDate) return 0
  const diff = differenceInCalendarDays(scheduledDate, completedDate)
  return diff > 0 ? diff : 0
}

// --- 3. PROCESSORS ---
export const processCompletedLessons = async (
  userId: string,
  dateRange: { start: Date; end: Date },
  scheduledSessions: AttendanceInput[]
): Promise<LessonProgressStat[]> => {
  const completedProgress = await db.userProgress.findMany({
    where: {
      studentId: userId, // ✅ ĐÃ SỬA: userId -> studentId
      isCompleted: true,
      completedAt: { gte: dateRange.start, lte: dateRange.end },
    },
    include: {
      lesson: {
        select: {
          title: true,
          module: { select: { courseId: true, course: { select: { teacherId: true } } } },
        },
      },
    },
  })

  return completedProgress.map((p) => {
    const matchedSession = scheduledSessions.find(
      (s) => s.classSession?.courseId === p.lesson.module.courseId
    )

    const completedAt = p.completedAt as Date
    const scheduledDate = matchedSession?.classSession?.startTime

    const lateDays = calculateLateDays(completedAt, scheduledDate)
    const earlyDays = calculateEarlyDays(completedAt, scheduledDate)

    return {
      id: p.lessonId,
      title: p.lesson.title,
      courseId: p.lesson.module.courseId,
      teacherId: p.lesson.module.course.teacherId,
      completedAt: completedAt.toISOString(),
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
    lessonId: linkedLesson?.id || "",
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
    lessonId: linkedLesson?.id || "",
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
