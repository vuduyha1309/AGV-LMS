"use client"

import { EnrollmentChart } from "@/app/(dashboard)/components/dashboard/EnrollmentChart"
import { RightPanel } from "@/app/(dashboard)/components/dashboard/RightPanel"
import { StatsCards } from "@/app/(dashboard)/components/dashboard/StatsCards"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { useTeacherDashboard } from "@/lib/hooks/dashboard/useTeacherDashboard"
import { Calendar } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function TeacherDashboardPage() {
  const { stats, chartData, recentActivities, quickCourses, teacherName, isLoading } =
    useTeacherDashboard()

  const [isMounted, setIsMounted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || isLoading) {
    return <DashboardLoading />
  }

  return (
    <div className="px-4 lg:px-6 space-y-6">
      {/* 1. Header */}
      <PageHeader
        title="Bảng điều khiển"
        description={`Chào mừng trở lại, ${teacherName}. Đây là những gì đang diễn ra hôm nay.`}
        primaryAction={{
          label: "Lịch trình",
          icon: <Calendar className="w-4 h-4" />,
          onClick: () => router.push("/teacher/schedule"),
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
