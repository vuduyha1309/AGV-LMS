"use client"

import { PageHeader } from "@/components/shared/component/PageHeader"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { useStudentDashboard } from "@/lib/hooks/dashboard/useStudentDashboard"
import { Calendar } from "lucide-react"
import { useRouter } from "next/navigation" // 1. Import useRouter
import { useEffect, useState } from "react"

import { EnrollmentChart } from "@/app/(dashboard)/components/dashboard/EnrollmentChart"
import { RightPanel } from "@/app/(dashboard)/components/dashboard/RightPanel"
import { ContinueLearningList } from "@/app/(dashboard)/components/dashboard/students/ContinueLearningList"
import { StudentStatsCards } from "@/app/(dashboard)/components/dashboard/students/StudentStatsCards"

export default function StudentDashboardPage() {
  const { stats, chartData, recentActivities, activeCourses, studentName, isLoading } =
    useStudentDashboard()

  const [isMounted, setIsMounted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || isLoading || !stats) {
    return <DashboardLoading />
  }

  const quickAccessCourses = (activeCourses || []).slice(0, 2)

  return (
    <div className="space-y-6 px-4 lg:px-6">
      {/* 1. Header */}
      <PageHeader
        title="Bảng điều khiển"
        description={`Chào mừng trở lại, ${studentName}. Chúc bạn một ngày học tập hiệu quả!`}
        primaryAction={{
          label: "Lịch trình",
          icon: <Calendar className="w-4 h-4" />,
          onClick: () => router.push("/student/schedule"),
        }}
      />

      {/* 2. Stats Cards */}
      <StudentStatsCards stats={stats} />

      {/* 3. Main Content Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <EnrollmentChart
            data={chartData || []}
            title="Hoạt động học tập"
            subtitle="Số giờ học mỗi ngày trong tuần"
            legend="Giờ"
          />
          <ContinueLearningList courses={activeCourses || []} />
        </div>

        <RightPanel
          activities={recentActivities || []}
          quickCourses={quickAccessCourses}
          role="student"
        />
      </div>
    </div>
  )
}
