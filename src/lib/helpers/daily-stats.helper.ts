import { AssignmentStat, AttendanceInput, SubmissionInput } from "@/lib/types/daily-stats.types"
import { differenceInCalendarDays } from "date-fns"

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
  }
}
