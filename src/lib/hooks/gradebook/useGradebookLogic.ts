import { useGradebookAssignments, useGradebookStats } from "@/lib/hooks/gradebook"
import { useCallback } from "react"

interface UseGradebookLogicProps {
  courseId: string
}

export function useGradebookLogic({ courseId }: UseGradebookLogicProps) {
  // Stats and Assignments
  const {
    stats,
    isLoading: isStatsLoading,
    error: statsError,
    refetch: refetchStats,
  } = useGradebookStats({ courseId })

  const {
    assignments,
    isLoading: isAssignmentsLoading,
    error: assignmentsError,
    isEmpty,
    isNotFound,
    searchTerm,
    setSearchTerm,
    handleViewAssignmentDetail,
    refetch: refetchAssignments,
  } = useGradebookAssignments({ courseId })

  const handleRefetchAll = useCallback(async () => {
    await Promise.all([refetchStats(), refetchAssignments()])
  }, [refetchStats, refetchAssignments])

  return {
    // Gradebook Data
    assignments,
    stats,
    totalStudents: stats.totalStudents,
    isGradebookLoading: isStatsLoading || isAssignmentsLoading,
    gradebookError: statsError || assignmentsError,
    isEmpty,
    isNotFound,

    // Actions & State
    searchTerm,
    setSearchTerm,
    handleViewAssignmentDetail,
    refetch: handleRefetchAll,
  }
}
