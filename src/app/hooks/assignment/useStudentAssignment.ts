import { useQuery } from "@blitzjs/rpc"
import { SubmissionStatus } from "@prisma/client"
import { useState } from "react"

import getStudentAssignments from "@/app/(dashboard)/data/queries/assigment/get-student-assignments.query"

interface StudentAssignment {
  id: string
  title: string | null
  duration: number | null
  courseName: string
  moduleName: string
  submissionStatus: SubmissionStatus | null
}

type SubmissionStatusFilter = "all" | SubmissionStatus

export function useStudentAssignment(courseId?: string) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeStatus, setActiveStatus] = useState<SubmissionStatusFilter>("all")

  const [stats, { isLoading: loading }] = useQuery(
    getStudentAssignments,
    courseId ? { courseId } : undefined
  )

  const assignments = stats?.assignments || []

  const filteredAssignments = assignments.filter((assignment: StudentAssignment) => {
    // Filter by status
    const statusMatch = activeStatus === "all" || assignment.submissionStatus === activeStatus

    // Filter by search query
    const searchMatch =
      assignment.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.courseName.toLowerCase().includes(searchQuery.toLowerCase())

    return statusMatch && searchMatch
  })

  const tabs = [
    { id: "all", label: `Tất cả` },
    { id: "NOT_ASSIGNED", label: `Chưa phải làm` },
    { id: "NOT_SUBMITTED", label: `Chưa nộp` },
    { id: "SUBMITTED", label: `Đã nộp` },
    { id: "GRADED", label: `Đã chấm` },
    { id: "LATE", label: `Nộp trễ` },
  ]

  return {
    stats,
    loading,
    searchQuery,
    setSearchQuery,
    activeStatus,
    setActiveStatus,
    filteredAssignments,
    tabs,
  }
}
