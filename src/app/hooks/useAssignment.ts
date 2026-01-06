import { useQuery } from "@blitzjs/rpc"
import { useState } from "react"

import getTeacherAssignments from "@/app/(dashboard)/data/queries/assigment/assignment.query"
import { AssignmentStatusType } from "@/types"

interface UseAssignmentOptions {
  teacherId: string
}

export function useAssignment({ teacherId }: UseAssignmentOptions) {
  const [activeTab, setActiveTab] = useState<AssignmentStatusType | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [stats, { isLoading: loading }] = useQuery(
    getTeacherAssignments,
    { teacherId, status: activeTab },
    { enabled: !!teacherId }
  )

  const filteredAssignments = (stats?.assignments || []).filter(
    (assignment) =>
      assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.courseName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const tabs = [
    { id: "all", label: `Tất cả (${stats?.all || 0})` },
    { id: "PENDING", label: `Đang chờ (${stats?.pending || 0})` },
    { id: "UNDER_REVIEW", label: `Cần xem xét (${stats?.underReview || 0})` },
  ]

  return {
    stats,
    loading,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    filteredAssignments,
    tabs,
  }
}
