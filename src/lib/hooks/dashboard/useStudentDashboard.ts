import { calculateStudentDashboard } from "@/lib/helpers/student-dashboard.helper"

import getDashboardActivities from "@/app/(dashboard)/data/queries/dashboard/student/get-dashboard-activities.query"
import getStudentEnrollments from "@/app/(dashboard)/data/queries/dashboard/student/get-student-enrollments.query"
import getStudentProfile from "@/app/(dashboard)/data/queries/dashboard/student/get-student-profile.query"
import getStudentProgress from "@/app/(dashboard)/data/queries/dashboard/student/get-student-progress.query"
import { useQuery } from "@blitzjs/rpc"
import { useMemo } from "react"

export const useStudentDashboard = () => {
  const [enrollments, { isLoading: l1 }] = useQuery(getStudentEnrollments, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })
  const [progressData, { isLoading: l2 }] = useQuery(getStudentProgress, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })
  const [recentActivities, { isLoading: l3 }] = useQuery(getDashboardActivities, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })
  const [studentProfile, { isLoading: l4 }] = useQuery(getStudentProfile, null, {
    suspense: false,
    refetchOnWindowFocus: false,
  })

  const isLoading = l1 || l2 || l3 || l4

  // 2. LOGIC
  const dashboardData = useMemo(() => {
    if (!enrollments || !progressData || !studentProfile) return null

    return calculateStudentDashboard({
      enrollments,
      userProgress: progressData.userProgress,
      submissions: progressData.submissions,
      recentActivities: recentActivities || [],
      studentProfile,
    })
  }, [enrollments, progressData, recentActivities, studentProfile])

  return { ...dashboardData, isLoading }
}
