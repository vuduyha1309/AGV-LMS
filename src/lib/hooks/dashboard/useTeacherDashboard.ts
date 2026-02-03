import getDashboardActivities from "@/app/(dashboard)/data/queries/dashboard/teacher/get-dashboard-activities.query"
import getTeacherMainStats from "@/app/(dashboard)/data/queries/dashboard/teacher/get-teacher-main-stats.query"
import getTeacherProfile from "@/app/(dashboard)/data/queries/dashboard/teacher/get-teacher-profile.query"
import getTeacherQuickAccess from "@/app/(dashboard)/data/queries/dashboard/teacher/get-teacher-quick-access.query"
import { calculateTeacherChartData, calculateTeacherStats } from "@/lib/helpers/dashboard.helper"
import { useQuery } from "@blitzjs/rpc"
import { useMemo } from "react"

export const useTeacherDashboard = () => {
  const [mainData, { isLoading: l1 }] = useQuery(getTeacherMainStats, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })
  const [quickCourses, { isLoading: l2 }] = useQuery(getTeacherQuickAccess, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })
  const [recentActivities, { isLoading: l3 }] = useQuery(getDashboardActivities, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })
  const [profile, { isLoading: l4 }] = useQuery(getTeacherProfile, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })

  const isLoading = l1 || l2 || l3 || l4

  // 2. LOGIC
  const stats = useMemo(() => calculateTeacherStats(mainData), [mainData])
  const chartData = useMemo(() => calculateTeacherChartData(mainData), [mainData])

  return {
    stats,
    chartData,
    recentActivities: recentActivities || [],
    quickCourses: quickCourses || [],
    teacherName: profile?.name || "Giáo viên",
    isLoading,
  }
}
