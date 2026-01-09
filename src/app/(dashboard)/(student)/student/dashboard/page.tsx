"use client"

import { useEffect, useState } from "react"
import { useStudentDashboard } from "@/app/hooks/dashboard/useStudentDashboard"
import { PageHeader } from "@/app/components/shared/component/PageHeader"
import { Calendar, BarChart3, Loader2 } from "lucide-react"

import { StudentStatsCards } from "@/app/(dashboard)/components/dashboard/students/StudentStatsCards"
import { ContinueLearningList } from "@/app/(dashboard)/components/dashboard/students/ContinueLearningList"
import { EnrollmentChart } from "@/app/(dashboard)/components/dashboard/EnrollmentChart"
import { RightPanel } from "@/app/(dashboard)/components/dashboard/RightPanel"

export default function StudentDashboardPage() {
  const { stats, chartData, recentActivities, activeCourses, studentName, isLoading } =
    useStudentDashboard()

  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || isLoading || !stats) {
    return (
      <div className="h-screen flex items-center justify-center text-muted-foreground gap-2">
        <Loader2 className="h-5 w-5 animate-spin" /> Đang tải dữ liệu học tập...
      </div>
    )
  }

  // Lấy 2 khóa học active cho phần Quick Access (Truy cập nhanh)
  const quickAccessCourses = activeCourses.slice(0, 2)

  return (
    <div className="flex-1 space-y-8 px-4 lg:px-6 py-6 font-sans text-foreground">
      {/* 1. Header */}
      <PageHeader
        title="Bảng điều khiển"
        description={`Chào mừng trở lại, ${studentName}. Chúc bạn một ngày học tập hiệu quả!`}
        primaryAction={{
          label: "Xem tiến độ",
          icon: <BarChart3 className="w-4 h-4" />,
        }}
        secondaryAction={{
          label: "Lịch trình",
          icon: <Calendar className="w-4 h-4" />,
        }}
      />

      {/* 2. Stats Cards (4 thẻ thống kê) */}
      <StudentStatsCards stats={stats} />

      {/* 3. Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Cột trái: Biểu đồ & Tiếp tục học */}
        <div className="col-span-4">
          <EnrollmentChart
            data={chartData}
            title="Hoạt động học tập"
            subtitle="Số giờ học mỗi ngày trong tuần"
            legend="Giờ"
          />
          <ContinueLearningList courses={activeCourses} />
        </div>

        {/* Cột phải: Hoạt động gần đây & Truy cập nhanh */}
        <RightPanel activities={recentActivities} quickCourses={quickAccessCourses} />
      </div>
    </div>
  )
}
