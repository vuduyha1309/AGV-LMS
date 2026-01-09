"use client"

import { useTeacherDashboard } from "@/app/hooks/dashboard/useTeacherDashboard"
import { PageHeader } from "@/app/components/shared/component/PageHeader"
import { StatsCards } from "@/app/(dashboard)/components/dashboard/StatsCards"
import { EnrollmentChart } from "@/app/(dashboard)/components/dashboard/EnrollmentChart"
import { RightPanel } from "@/app/(dashboard)/components/dashboard/RightPanel"
import { Calendar, BarChart3, Loader2 } from "lucide-react"
import { useEffect, useState } from "react"

export default function TeacherDashboardPage() {
  const { stats, chartData, upcomingAssignments, quickCourses, teacherName, isLoading } =
    useTeacherDashboard()

  // State để kiểm tra mount (Fix lỗi Hydration)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || isLoading) {
    return (
      <div className="h-screen flex items-center justify-center text-muted-foreground gap-2">
        <Loader2 className="h-5 w-5 animate-spin" /> Đang tải dữ liệu bảng điều khiển...
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-8 px-4 lg:px-6 py-6 font-sans text-foreground">
      {/* 1. Header */}
      <PageHeader
        title="Bảng điều khiển"
        description={`Chào mừng trở lại, ${teacherName}. Đây là những gì đang diễn ra hôm nay.`}
        primaryAction={{
          label: "Xem thống kê",
          icon: <BarChart3 className="w-4 h-4" />,
        }}
        secondaryAction={{
          label: "Lịch trình",
          icon: <Calendar className="w-4 h-4" />,
        }}
      />

      {/* 2. Stats Cards */}
      <StatsCards stats={stats} />

      {/* 3. Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <EnrollmentChart data={chartData} />
        <RightPanel assignments={upcomingAssignments} quickCourses={quickCourses} />
      </div>
    </div>
  )
}
