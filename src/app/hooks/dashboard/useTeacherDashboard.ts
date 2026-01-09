"use client"

import { useQuery } from "@blitzjs/rpc"
import { useMemo } from "react"
import getTeacherDashboard from "@/app/(dashboard)/data/queries/dashboard/get-teacherdashboard.query"
import { SubmissionStatus } from "@prisma/client"

export const useTeacherDashboard = () => {
  // 1. Fetch Raw Data from Backend
  const [data, { isLoading, error }] = useQuery(getTeacherDashboard, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })

  // 2. STATS CALCULATION LOGIC (Wrapped in useMemo to prevent re-calculation on every render)
  const stats = useMemo(() => {
    // Default values when no data is available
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
    // Time marker: Start of the current month
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    // --- A. CALCULATE COURSES ---
    const totalCourses = data.courses.length
    const coursesLastMonth = data.courses.filter(
      (c) => new Date(c.createdAt) < startOfThisMonth
    ).length
    const coursesGrowth = totalCourses - coursesLastMonth

    // --- B. CALCULATE STUDENTS ---
    const totalStudents = data.enrollments.length
    const studentsLastMonth = data.enrollments.filter(
      (e) => new Date(e.enrollmentDate) < startOfThisMonth
    ).length
    const studentsGrowth = totalStudents - studentsLastMonth

    // --- C. CALCULATE PENDING ASSIGNMENTS ---
    // Compare current SUBMITTED count with the backlog from last month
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

    // --- D. CALCULATE AVERAGE SCORE (%) ---
    const gradedSubmissions = data.submissions.filter(
      (s) => s.status === SubmissionStatus.GRADED && s.score !== null
    )

    // Helper function: Calculate average % (Normalize grading scale)
    const calculateAvg = (subs: typeof gradedSubmissions) => {
      if (subs.length === 0) return 0

      const totalPercent = subs.reduce((acc, curr) => {
        const score = curr.score || 0
        // Get maxScore, default to 100 if missing to avoid division by zero
        const maxScore = curr.assignment?.maxScore || 100

        // Formula: (Score / Max Score) * 100
        return acc + (score / maxScore) * 100
      }, 0)

      return Math.round(totalPercent / subs.length)
    }

    // Calculate Current vs Last Month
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

  // 3. CHART CALCULATION LOGIC (Last 7 days)
  const chartData = useMemo(() => {
    if (!data) return []

    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      const dateString = d.toDateString()

      // Count enrollments for that specific day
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
    upcomingAssignments: data?.upcomingAssignments || [],
    quickCourses: data?.quickCourses || [],
    teacherName: data?.teacherName || "Teacher",
    isLoading,
    error,
  }
}
