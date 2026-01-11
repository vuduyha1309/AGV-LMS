import { useQuery } from "@blitzjs/rpc"
import { useState } from "react"

import getTeacherAssignments from "@/app/(dashboard)/data/queries/assigment/assignment.query"
import { ASSIGNMENT_STATUS } from "@/lib/constants"
import { AssignmentStatusType } from "@/types"

export function useAssignment() {
  const [activeTab, setActiveTab] = useState<AssignmentStatusType | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [stats, { isLoading: loading }] = useQuery(getTeacherAssignments, { status: activeTab })

  const filteredAssignments = (stats?.assignments || []).filter((assignment) =>
    assignment.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const tabs = [
    { id: "all", label: `Tất cả` },
    { id: ASSIGNMENT_STATUS.DRAFT, label: `Bản nháp` },
    { id: ASSIGNMENT_STATUS.PUBLISHED, label: `Công khai` },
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
