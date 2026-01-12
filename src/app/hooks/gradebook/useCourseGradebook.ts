"use client"

import getCourseGradebook from "@/app/(dashboard)/data/queries/get-course-gradebook.query"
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
    (data?.assignments.length ?? ARRAY_LENGTH.EMPTY) === ARRAY_LENGTH.EMPTY && !deferredSearch
  const isNotFound =
    deferredSearch.length > ARRAY_LENGTH.HAS_ITEMS &&
    (data?.assignments.length ?? ARRAY_LENGTH.EMPTY) === ARRAY_LENGTH.EMPTY

  return {
    assignments: data?.assignments ?? [],
    stats: data?.stats ?? DEFAULT_STATS,
    totalStudents: data?.totalStudents ?? 0,
    isLoading,
    error,
    isEmpty,
    isNotFound,
    searchTerm,
    setSearchTerm,
    refetch,
  }
}
