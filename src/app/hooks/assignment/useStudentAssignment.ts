import { useQuery } from "@blitzjs/rpc"
import { SubmissionStatus } from "@prisma/client"
import { useState } from "react"

import getStudentAssignments from "@/app/(dashboard)/data/queries/assigment/get-student-assignments.query"
import { STUDENT_ASSIGNMENT_TABS } from "@/lib/constants/submission-status.constants"

// interface StudentAssignment {
//   id: string
//   title: string | null
//   duration: number | null
//   courseName: string
//   moduleName: string
//   submissionStatus: SubmissionStatus
// }

type SubmissionStatusFilter = "all" | SubmissionStatus

export function useStudentAssignment(courseId?: string) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeStatus, setActiveStatus] = useState<SubmissionStatusFilter>("all")

  const [stats, { isLoading: loading }] = useQuery(
    getStudentAssignments,
    courseId ? { courseId } : undefined
  )

  const assignments = stats?.assignments || []

  const filteredAssignments = assignments.filter((assignment) => {
    if (assignment.submissionStatus === null) return false

    const statusMatch = activeStatus === "all" || assignment.submissionStatus === activeStatus

    const searchMatch =
      assignment.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.courseName.toLowerCase().includes(searchQuery.toLowerCase())

    return statusMatch && searchMatch
  })

  return {
    stats,
    loading,
    searchQuery,
    setSearchQuery,
    activeStatus,
    setActiveStatus,
    filteredAssignments,
    tabs: STUDENT_ASSIGNMENT_TABS,
  }
}
