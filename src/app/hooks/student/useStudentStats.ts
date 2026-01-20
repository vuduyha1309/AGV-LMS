import { ActivityItem } from "@/app/(dashboard)/components/learning-process/RecentActivityCard"
import { calculateAverageScore, getGrade } from "@/lib/helpers/student.helpers"
import { AssignmentInput, UseStudentStatsProps } from "@/lib/types/student-stats.types"
import { useMemo } from "react"

export const useStudentStats = ({
  currentCourse,
  modules,
  assignments,
  courses,
}: UseStudentStatsProps) => {
  return useMemo(() => {
    if (!currentCourse) {
      return {
        avgScore: 0,
        grade: "Chưa xếp loại",
        totalLessons: 0,
        completedLessons: 0,
        totalCourses: 0,
        completedCourses: 0,
        activities: [],
      }
    }

    const sanitizedAssignments = assignments.map((a: AssignmentInput) => ({
      ...a,
      score: a.score ?? null,
    }))

    const avgScore = calculateAverageScore(sanitizedAssignments)
    const grade = getGrade(avgScore)

    const totalLessons = modules.reduce((acc, m) => acc + m.totalLessons, 0)
    const completedLessons = modules.reduce((acc, m) => acc + m.completedLessons, 0)

    const totalCourses = courses.length
    const completedCourses = courses.filter((c) => c.totalProgress === 100).length

    const activities: ActivityItem[] = []

    if (currentCourse.enrollmentDate) {
      activities.push({
        id: "enrollment",
        type: "ENROLLMENT",
        title: "Tham gia khóa học",
        description: currentCourse.title || "",
        date: currentCourse.enrollmentDate,
      })
    }

    assignments.forEach((assign) => {
      if (assign.submittedAt) {
        const hasScore = assign.score !== null && assign.score !== undefined

        activities.push({
          id: `assign-${assign.id}`,
          type: "ASSIGNMENT",
          title: "Nộp bài tập",
          description: `${assign.title} (${
            hasScore ? `Điểm: ${assign.score}/${assign.maxScore}` : "Chờ chấm"
          })`,
          date: assign.submittedAt,
        })
      }
    })

    const sortedActivities = activities
      .sort((a, b) => {
        const dateA = new Date(a.date || 0).getTime()
        const dateB = new Date(b.date || 0).getTime()
        return dateB - dateA
      })
      .slice(0, 5)

    return {
      avgScore,
      grade,
      totalLessons,
      completedLessons,
      totalCourses,
      completedCourses,
      activities: sortedActivities,
    }
  }, [currentCourse, modules, assignments, courses])
}
