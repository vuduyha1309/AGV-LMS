import { useQuery } from "@blitzjs/rpc"
import { useState } from "react"

import getTeacherAssignments from "@/app/(dashboard)/data/queries/assigment/assignment.query"
import { ASSIGNMENT_TABS } from "@/lib/constants"
import { AssignmentStatusType } from "@/types"

export function useAssignment() {
  const [activeTab, setActiveTab] = useState<AssignmentStatusType | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [stats, { isLoading: loading, error }] = useQuery(getTeacherAssignments, {
    status: activeTab,
  })

  const filteredAssignments = (stats?.assignments || []).filter((assignment) =>
    assignment.title?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const tabs = ASSIGNMENT_TABS

  return {
    stats,
    loading,
    error,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    filteredAssignments,
    tabs,
  }
}
