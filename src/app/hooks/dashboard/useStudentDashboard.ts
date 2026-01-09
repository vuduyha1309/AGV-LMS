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

    // Tính toán thời gian Tuần này vs Tuần trước (Để tính tăng trưởng giờ học)
    const currentDay = now.getDay() // 0 là CN, 1 là Thứ 2
    const diffToMonday = currentDay === 0 ? 6 : currentDay - 1

    const startOfWeek = new Date(now)
    startOfWeek.setDate(now.getDate() - diffToMonday)
    startOfWeek.setHours(0, 0, 0, 0) // 0h sáng Thứ 2 tuần này

    const startOfLastWeek = new Date(startOfWeek)
    startOfLastWeek.setDate(startOfWeek.getDate() - 7) // 0h sáng Thứ 2 tuần trước

    // --- 1. TÍNH KHÓA HỌC (Card 1) ---
    const totalCourses = data.enrollments.length
    const coursesLastMonth = data.enrollments.filter(
      (e) => new Date(e.enrollmentDate) < startOfThisMonth
    ).length
    const coursesGrowth = totalCourses - coursesLastMonth

    // --- 2. TÍNH GIỜ HỌC (Card 2) ---
    // Hàm helper: Tính tổng giờ từ danh sách progress (duration là phút -> chia 60)
    const calculateHours = (progressList: typeof data.userProgress) =>
      progressList.reduce((acc, curr) => acc + (curr.lesson.duration || 0), 0) / 60

    const totalHours = parseFloat(calculateHours(data.userProgress).toFixed(1))

    // Lọc progress theo tuần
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

    // Tính % tăng trưởng giờ học
    let hoursGrowthPercent = 0
    if (hoursLastWeek > 0) {
      hoursGrowthPercent = Math.round(((hoursThisWeek - hoursLastWeek) / hoursLastWeek) * 100)
    } else if (hoursThisWeek > 0) {
      hoursGrowthPercent = 100
    }

    // --- 3. TÍNH BÀI HỌC ĐÃ HOÀN THÀNH (Card 3) ---
    const totalCompletedLessons = data.userProgress.length
    // Số bài học hoàn thành trong tuần này
    const lessonsGrowth = progressThisWeek.length

    // --- 4. TÍNH BÀI TẬP (Card 4) ---
    const allAssignments = data.enrollments.flatMap((e) => e.course.assignments)
    const submittedIds = new Set(data.submissions.map((s) => s.assignmentId))

    // Bài chưa nộp
    const pendingAssignments = allAssignments.filter((a) => !submittedIds.has(a.id))
    const totalPending = pendingAssignments.length

    // Tính deadline ngày mai
    const tomorrow = new Date(now)
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)

    const dayAfterTomorrow = new Date(tomorrow)
    dayAfterTomorrow.setDate(tomorrow.getDate() + 1)

    const dueTomorrowCount = pendingAssignments.filter((a) => {
      if (!a.deadline) return false
      const d = new Date(a.deadline)
      return d >= tomorrow && d < dayAfterTomorrow
    }).length

    // --- 5. BIỂU ĐỒ (Giờ học mỗi ngày trong tuần) ---
    const chartData = Array.from({ length: 7 }).map((_, i) => {
      const day = new Date(startOfWeek)
      day.setDate(day.getDate() + i)

      const dailyProgress = data.userProgress.filter(
        (p) => p.completedAt && new Date(p.completedAt).toDateString() === day.toDateString()
      )
      const dailyHours = calculateHours(dailyProgress)

      // Format tên thứ: T2, T3... CN
      const dayName = day.toLocaleDateString("vi-VN", { weekday: "short" }).replace("Th ", "Th")

      return {
        name: i === 6 ? "CN" : dayName,
        value: parseFloat(dailyHours.toFixed(1)),
      }
    })

    // --- 6. KHÓA HỌC ACTIVE (Card 7 & 8) ---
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
        dueTomorrowCount,
      },
      chartData,
      recentActivities: data.recentActivities,
      activeCourses,
      studentName: data.studentName,
    }
  }, [data])

  return { ...dashboardData, isLoading }
}
