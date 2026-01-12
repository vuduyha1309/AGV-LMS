import { useQuery } from "@blitzjs/rpc"
import { useState } from "react"

import getStudentAssignments from "@/app/(dashboard)/data/queries/assigment/get-student-assignments.query"

type SubmissionStatusType = "PENDING" | "SUBMITTED" | "GRADED" | "LATE"

export function useStudentAssignments(studentId: string) {
  const [activeTab, setActiveTab] = useState<SubmissionStatusType | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [stats, { isLoading: loading }] = useQuery(
    getStudentAssignments,
    { studentId },
    {
      suspense: false,
    }
  )

  const filteredAssignments = (stats?.assignments || []).filter((assignment) => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchQuery.toLowerCase())

    if (activeTab === "all") {
      return matchesSearch
    }

    // Filter by submission status
    if (activeTab === "PENDING") {
      return matchesSearch && !assignment.submission
    }

    if (activeTab === "SUBMITTED") {
      return matchesSearch && assignment.submission && assignment.submission.status === "SUBMITTED"
    }

    if (activeTab === "GRADED") {
      return matchesSearch && assignment.submission && assignment.submission.status === "GRADED"
    }

    if (activeTab === "LATE") {
      return matchesSearch && assignment.submission && assignment.submission.status === "LATE"
    }

    return matchesSearch
  })

  const tabs = [
    { id: "all", label: `Tất cả (${stats?.total || 0})` },
    { id: "PENDING", label: `Chưa nộp (${stats?.pending || 0})` },
    { id: "SUBMITTED", label: `Đã nộp (${stats?.submitted || 0})` },
    { id: "GRADED", label: `Đã chấm (${stats?.graded || 0})` },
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
