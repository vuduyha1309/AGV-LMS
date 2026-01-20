"use client"

import { GradebookHeader } from "@/app/(dashboard)/components/gradebook/GradebookHeader"
import { GradebookStats } from "@/app/(dashboard)/components/gradebook/GradebookStats"
import { GradebookTable } from "@/app/(dashboard)/components/gradebook/GradebookTable"
import { DashboardLoading } from "@/app/components/shared/loading/DashboardLoading"
import { useCourseDetail } from "@/app/hooks"
import { useCourseGradebook } from "@/app/hooks/gradebook"
import { useParams } from "next/navigation"

export default function GradebookPage() {
  const params = useParams()
  const courseId = params.courseId as string

  const { course, error, isLoading: isCourseLoading } = useCourseDetail(courseId)

  const {
    assignments,
    stats,
    isLoading,
    isEmpty,
    isNotFound,
    searchTerm,
    setSearchTerm,
    handleViewAssignmentDetail,
  } = useCourseGradebook({ courseId })

  if (error) {
    throw error
  }

  if (isCourseLoading) {
    return <DashboardLoading />
  }

  return (
    <div className="space-y-6 px-4 lg:px-6">
      {/* Header */}
      <GradebookHeader
        courseName={course?.title ?? "Khóa học"}
        // onExport={() => {
        //   // TODO: Export functionality
        // }}
        // onFilter={() => {
        //   // TODO: Filter functionality
        // }}
      />

      {/* Stats Cards */}
      <GradebookStats stats={stats} />

      {/* Table */}
      <GradebookTable
        assignments={assignments}
        isEmpty={isEmpty}
        isNotFound={isNotFound}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        isLoading={isLoading}
        onViewDetail={handleViewAssignmentDetail}
      />
    </div>
  )
}
