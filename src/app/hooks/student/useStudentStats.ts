import { ActivityItem } from "@/app/(dashboard)/components/learning-process/RecentActivityCard"
import { calculateAverageScore, getGrade } from "@/lib/helpers/student.helpers"
import { AssignmentInput, UseStudentStatsProps } from "@/lib/types/student-stats.types"
import { useMemo } from "react"

interface ActivityLogMetadata {
  title?: string
  description?: string
  score?: number
  [key: string]: unknown
}

interface ActivityLogData {
  id: string
  action: string
  entityType: string
  createdAt: Date
  metadata: unknown
}

interface ExtendedStatsProps extends UseStudentStatsProps {
  activityLogs?: ActivityLogData[]
}

export const useStudentStats = ({
  currentCourse,
  modules,
  assignments,
  courses,
  activityLogs = [],
}: ExtendedStatsProps) => {
  return useMemo(() => {
    if (!currentCourse) {
      return {
        avgScore: 0,
        grade: "Mới bắt đầu",
        totalLessons: 0,
        completedLessons: 0,
        totalCourses: 0,
        completedCourses: 0,
        activities: [],
      }
    }

    // --- Logic Assignment ---
    const sanitizedAssignments = assignments.map((a: AssignmentInput) => ({
      ...a,
      score: a.score ?? null,
    }))

    const gradedAssignmentsCount = sanitizedAssignments.filter((a) => a.score !== null).length
    const avgScore = calculateAverageScore(sanitizedAssignments)
    const grade = gradedAssignmentsCount > 0 ? getGrade(avgScore) : "Mới bắt đầu"

    const totalLessons = modules.reduce((acc, m) => acc + m.totalLessons, 0)
    const completedLessons = modules.reduce((acc, m) => acc + m.completedLessons, 0)

    const totalCourses = courses.length
    const completedCourses = courses.filter((c) => c.totalProgress === 100).length

    const activities: ActivityItem[] = activityLogs.map((log) => {
      const metadata = log.metadata as ActivityLogMetadata | null

      let type: "LESSON" | "ASSIGNMENT" | "ENROLLMENT" = "LESSON"
      if (log.entityType === "ASSIGNMENT") type = "ASSIGNMENT"
      if (log.entityType === "COURSE" || log.action === "ENROLLED") type = "ENROLLMENT"

      let description = metadata?.description || ""

      if (!description) {
        if (log.action === "COMPLETED") description = "Đã hoàn thành bài học"
        if (log.action === "SUBMITTED") description = "Đã nộp bài tập"
        if (log.action === "GRADED") description = `Đã được chấm điểm: ${metadata?.score ?? 0}`
      }

      return {
        id: log.id,
        type: type,
        title: metadata?.title || "Hoạt động hệ thống",
        description: description,
        date: log.createdAt,
      }
    })

    return {
      avgScore,
      grade,
      totalLessons,
      completedLessons,
      totalCourses,
      completedCourses,
      activities,
    }
  }, [currentCourse, modules, assignments, courses, activityLogs])
}
