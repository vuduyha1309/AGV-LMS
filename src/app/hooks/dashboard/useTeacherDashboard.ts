"use client"

import { useQuery } from "@blitzjs/rpc"
import { useMemo } from "react"
import getTeacherDashboard from "@/app/(dashboard)/data/queries/dashboard/get-teacher-dashboard.query"
import { SubmissionStatus } from "@prisma/client"

export const useTeacherDashboard = () => {
  // 1. Fetch Raw Data from Backend
  const [data, { isLoading, error }] = useQuery(getTeacherDashboard, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })

  // 2. STATS CALCULATION LOGIC
  const stats = useMemo(() => {
    const defaultStats = {
      totalCourses: 0,
      coursesGrowth: 0,
      totalStudents: 0,
      studentsGrowth: 0,
      currentPending: 0,
      pendingGrowth: 0,
      currentAvg: 0,
      scoreGrowth: 0,
    }

    if (!data) return defaultStats

    const now = new Date()
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    // A. COURSES
    const totalCourses = data.courses.length
    const coursesLastMonth = data.courses.filter(
      (c) => new Date(c.createdAt) < startOfThisMonth
    ).length
    const coursesGrowth = totalCourses - coursesLastMonth

    // B. STUDENTS
    const totalStudents = data.enrollments.length
    const studentsLastMonth = data.enrollments.filter(
      (e) => new Date(e.enrollmentDate) < startOfThisMonth
    ).length
    const studentsGrowth = totalStudents - studentsLastMonth

    // C. PENDING
    const currentPending = data.submissions.filter(
      (s) => s.status === SubmissionStatus.SUBMITTED
    ).length
    const pendingLastMonth = data.submissions.filter(
      (s) =>
        s.status === SubmissionStatus.SUBMITTED &&
        s.submittedAt &&
        new Date(s.submittedAt) < startOfThisMonth
    ).length
    const pendingGrowth = currentPending - pendingLastMonth

    // D. AVG SCORE
    const gradedSubmissions = data.submissions.filter(
      (s) => s.status === SubmissionStatus.GRADED && s.score !== null
    )

    const calculateAvg = (subs: typeof gradedSubmissions) => {
      if (subs.length === 0) return 0
      const totalPercent = subs.reduce((acc, curr) => {
        const score = curr.score || 0
        const maxScore = curr.assignment?.maxScore || 100
        return acc + (score / maxScore) * 100
      }, 0)
      return Math.round(totalPercent / subs.length)
    }

    const currentAvg = calculateAvg(gradedSubmissions)
    const gradedLastMonthList = gradedSubmissions.filter(
      (s) => s.gradedAt && new Date(s.gradedAt) < startOfThisMonth
    )
    const lastMonthAvg = calculateAvg(gradedLastMonthList)
    const scoreGrowth = parseFloat((currentAvg - lastMonthAvg).toFixed(1))

    return {
      totalCourses,
      coursesGrowth,
      totalStudents,
      studentsGrowth,
      currentPending,
      pendingGrowth,
      currentAvg,
      scoreGrowth,
    }
  }, [data])

  // 3. CHART LOGIC
  const chartData = useMemo(() => {
    if (!data) return []
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      const dateString = d.toDateString()
      const count = data.enrollments.filter(
        (e) => new Date(e.enrollmentDate).toDateString() === dateString
      ).length
      const dayName = d.toLocaleDateString("vi-VN", { weekday: "short" })
      return {
        name: dayName.replace("Th ", "Thứ "),
        value: count,
      }
    })
  }, [data])

  return {
    stats,
    chartData,
    recentActivities: data?.recentActivities || [],
    quickCourses: data?.quickCourses || [],
    teacherName: data?.teacherName || "Giáo viên",
    isLoading,
    error,
  }
}
