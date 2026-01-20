"use client"

import { EnrollmentChart } from "@/app/(dashboard)/components/dashboard/EnrollmentChart"
import { RightPanel } from "@/app/(dashboard)/components/dashboard/RightPanel"
import { StatsCards } from "@/app/(dashboard)/components/dashboard/StatsCards"
import { PageHeader } from "@/app/components/shared/component/PageHeader"
import { DashboardLoading } from "@/app/components/shared/loading/DashboardLoading"
import { useTeacherDashboard } from "@/app/hooks/dashboard/useTeacherDashboard"
import { BarChart3, Calendar } from "lucide-react"
import { useEffect, useState } from "react"

export default function TeacherDashboardPage() {
  const { stats, chartData, recentActivities, quickCourses, teacherName, isLoading } =
    useTeacherDashboard()

  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || isLoading) {
    return <DashboardLoading />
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

        <RightPanel activities={recentActivities} quickCourses={quickCourses} />
      </div>
    </div>
  )
}
