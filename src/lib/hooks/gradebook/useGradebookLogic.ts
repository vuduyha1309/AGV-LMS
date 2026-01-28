"use client"

import { useCourseDetail } from "@/lib/hooks/course"
import { useCourseGradebook } from "@/lib/hooks/gradebook"

interface UseGradebookLogicProps {
  courseId: string
}

export function useGradebookLogic({ courseId }: UseGradebookLogicProps) {
  const { course, error: courseError, isLoading: isCourseLoading } = useCourseDetail(courseId)

  const {
    assignments,
    stats,
    totalStudents,
    isLoading: isGradebookLoading,
    error: gradebookError,
    isEmpty,
    isNotFound,
    searchTerm,
    setSearchTerm,
    handleViewAssignmentDetail,
    refetch,
  } = useCourseGradebook({ courseId })

  return {
    // Course Data
    course,
    isCourseLoading,
    courseError,

    // Gradebook Data
    assignments,
    stats,
    totalStudents,
    isGradebookLoading,
    gradebookError,
    isEmpty,
    isNotFound,

    // Actions & State
    searchTerm,
    setSearchTerm,
    handleViewAssignmentDetail,
    refetch,
  }
}
