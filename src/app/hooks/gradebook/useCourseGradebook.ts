"use client"

import getCourseGradebook from "@/app/(dashboard)/data/queries/course/get-course-gradebook.query"
import { ARRAY_LENGTH, DEFAULT_STATS } from "@/lib/constants"
import { useQuery } from "@blitzjs/rpc"
import { useDeferredValue, useState } from "react"

interface UseCourseGradebookProps {
  courseId: string
}

export function useCourseGradebook({ courseId }: UseCourseGradebookProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const deferredSearch = useDeferredValue(searchTerm)

  const [data, { isLoading, error, refetch }] = useQuery(
    getCourseGradebook,
    { courseId, search: deferredSearch || undefined },
    { suspense: false, staleTime: 0 }
  )

  const isEmpty =
    (data?.gradebookData.assignments.length ?? ARRAY_LENGTH.EMPTY) === ARRAY_LENGTH.EMPTY &&
    !deferredSearch
  const isNotFound =
    deferredSearch.length > ARRAY_LENGTH.HAS_ITEMS &&
    (data?.gradebookData.assignments.length ?? ARRAY_LENGTH.EMPTY) === ARRAY_LENGTH.EMPTY
  return {
    assignments: data?.gradebookData.assignments ?? [],
    stats: data?.gradebookData.stats ?? DEFAULT_STATS,
    totalStudents: data?.gradebookData.totalStudents ?? 0,
    isLoading,
    error,
    isEmpty,
    isNotFound,
    searchTerm,
    setSearchTerm,
    refetch,
  }
}
