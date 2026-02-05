"use client"

import { EmptyState } from "@/components/shared/empty-state"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { useStudentAssignmentActions } from "@/lib/hooks/assignment/useStudentAssignmentActions"
import { SubmissionStatus } from "@prisma/client"
import { useEffect, useState } from "react"

import { StudentAssignmentRow } from "@/app/(dashboard)/components/assignment/list/StudentAssignmentRow"

export interface StudentAssignment {
  id: string
  uniqueKey?: string
  lessonId?: string
  title: string | null
  duration: number | null
  assignmentStatus: string
  courseName: string
  moduleName: string
  submissionStatus: SubmissionStatus | null
  submittedAt: Date | null
  score: number | null
}

interface StudentAssignmentTableProps {
  assignments: StudentAssignment[]
  loading: boolean
}

export function StudentAssignmentTable({ assignments, loading }: StudentAssignmentTableProps) {
  const [isLoading, setIsLoading] = useState(true)
  const { handleViewAssignment } = useStudentAssignmentActions()

  useEffect(() => {
    setIsLoading(loading)
  }, [loading])

  if (isLoading) {
    return <DashboardLoading />
  }

  if (assignments.length === 0) {
    return <EmptyState variant="assignment" title="Bạn chưa có bài tập nào" />
  }

  // Sort assignments by courseName so same course assignments are grouped together
  const sortedAssignments = [...assignments].sort((a, b) =>
    a.courseName.localeCompare(b.courseName)
  )

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden">
      {/* Table Header */}
      <div
        className="grid grid-cols-12 px-6 py-4 border-b border-gray-200 bg-white sticky top-0"
        style={{ columnGap: "16px" }}
      >
        <div className="col-span-3 text-sm font-medium text-gray-900">Tên bài tập</div>
        <div className="col-span-2 text-sm font-medium text-gray-900">Khóa học</div>
        <div className="col-span-2 text-sm font-medium text-gray-900">Thời lượng</div>
        <div className="col-span-3 text-sm font-medium text-gray-900">Trạng thái</div>
        <div className="col-span-2 text-sm font-medium text-gray-900 text-right">Thao tác</div>
      </div>

      {/* Assignment Rows */}
      {sortedAssignments.map((assignment) => (
        <StudentAssignmentRow
          key={assignment.uniqueKey || assignment.id}
          assignment={assignment}
          onView={handleViewAssignment}
        />
      ))}
    </div>
  )
}
