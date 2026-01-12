"use client"

import { useQuery } from "@blitzjs/rpc"
import { useMemo } from "react"
import getStudentDashboard from "@/app/(dashboard)/data/queries/dashboard/get-student-dashboard.query"

export const useStudentDashboard = () => {
  const [data, { isLoading }] = useQuery(getStudentDashboard, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })

  const dashboardData = useMemo(() => {
    if (!data) return null

    const now = new Date()
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    // Helper tính tuần
    const currentDay = now.getDay()
    const diffToMonday = currentDay === 0 ? 6 : currentDay - 1
    const startOfWeek = new Date(now)
    startOfWeek.setDate(now.getDate() - diffToMonday)
    startOfWeek.setHours(0, 0, 0, 0)

    const startOfLastWeek = new Date(startOfWeek)
    startOfLastWeek.setDate(startOfWeek.getDate() - 7)

    // --- 1. TÍNH KHÓA HỌC (Card 1) ---
    const totalCourses = data.enrollments.length
    const coursesLastMonth = data.enrollments.filter(
      (e) => new Date(e.enrollmentDate) < startOfThisMonth
    ).length
    const coursesGrowth = totalCourses - coursesLastMonth

    // --- 2. TÍNH GIỜ HỌC (Card 2) ---
    const calculateHours = (progressList: typeof data.userProgress) =>
      progressList.reduce((acc, curr) => acc + (curr.lesson.duration || 0), 0) / 60

    const totalHours = parseFloat(calculateHours(data.userProgress).toFixed(1))

    const progressThisWeek = data.userProgress.filter(
      (p) => p.completedAt && new Date(p.completedAt) >= startOfWeek
    )
    const progressLastWeek = data.userProgress.filter(
      (p) =>
        p.completedAt &&
        new Date(p.completedAt) >= startOfLastWeek &&
        new Date(p.completedAt) < startOfWeek
    )
    const hoursThisWeek = calculateHours(progressThisWeek)
    const hoursLastWeek = calculateHours(progressLastWeek)

    let hoursGrowthPercent = 0
    if (hoursLastWeek > 0) {
      hoursGrowthPercent = Math.round(((hoursThisWeek - hoursLastWeek) / hoursLastWeek) * 100)
    } else if (hoursThisWeek > 0) {
      hoursGrowthPercent = 100
    }

    // --- 3. TÍNH BÀI HỌC (Card 3) ---
    const totalCompletedLessons = data.userProgress.length
    const lessonsGrowth = progressThisWeek.length

    // --- 4. TÍNH BÀI TẬP (Card 4 - Logic Mới) ---

    // Danh sách ID các bài đã nộp
    const submittedIds = new Set(data.submissions.map((s) => s.assignmentId))

    // Lọc ra các bài CHƯA nộp
    const pendingAssignments = data.assignments.filter((a) => !submittedIds.has(a.id))
    const totalPending = pendingAssignments.length

    // Xác định mốc thời gian "Ngày mai" (Từ 00:00 ngày mai đến 00:00 ngày kia)
    const tomorrowStart = new Date(now)
    tomorrowStart.setDate(tomorrowStart.getDate() + 1)
    tomorrowStart.setHours(0, 0, 0, 0)

    const tomorrowEnd = new Date(tomorrowStart)
    tomorrowEnd.setDate(tomorrowEnd.getDate() + 1)

    // Đếm số bài sẽ hết hạn vào ngày mai
    const dueTomorrowCount = pendingAssignments.filter((a) => {
      if (!a.createdAt || !a.duration) return false

      // CÔNG THỨC: Hạn chót = Ngày tạo + Thời lượng (phút)
      const createdTime = new Date(a.createdAt).getTime()
      const durationInMs = a.duration * 60 * 1000 // Chuyển phút sang milliseconds
      const expireTime = new Date(createdTime + durationInMs)

      // Kiểm tra xem hạn chót có rơi vào khoảng thời gian ngày mai không
      return expireTime >= tomorrowStart && expireTime < tomorrowEnd
    }).length

    // --- 5. BIỂU ĐỒ ---
    const chartData = Array.from({ length: 7 }).map((_, i) => {
      const day = new Date(startOfWeek)
      day.setDate(day.getDate() + i)
      const dailyProgress = data.userProgress.filter(
        (p) => p.completedAt && new Date(p.completedAt).toDateString() === day.toDateString()
      )
      const dailyHours = calculateHours(dailyProgress)
      const dayName = day.toLocaleDateString("vi-VN", { weekday: "short" }).replace("Th ", "Th")
      return { name: i === 6 ? "CN" : dayName, value: parseFloat(dailyHours.toFixed(1)) }
    })

    // --- 6. KHÓA HỌC ACTIVE ---
    const activeCourses = [...data.enrollments]
      .sort((a, b) => new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime())
      .map((e) => ({
        id: e.course.id,
        title: e.course.title,
        imageUrl: e.course.imageUrl,
        progress: e.progress,
        status: "PUBLISHED",
      }))

    return {
      stats: {
        totalCourses,
        coursesGrowth,
        totalHours,
        hoursGrowthPercent,
        totalCompletedLessons,
        lessonsGrowth,
        totalPending,
        dueTomorrowCount, // Đã tính theo logic mới
      },
      chartData,
      recentActivities: data.recentActivities,
      activeCourses,
      studentName: data.studentName,
    }
  }, [data])

  return { ...dashboardData, isLoading }
}
