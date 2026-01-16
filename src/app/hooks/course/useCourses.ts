"use client"

import getCourses from "@/app/(dashboard)/data/queries/course/list-courses.query"
import { CourseWithCounts } from "@/app/(dashboard)/data/schema"
import { ALL_VALUE } from "@/lib/constants"
import { FilterStatus } from "@/lib/types/course.types"
import { useQuery } from "@blitzjs/rpc"
import { useCallback, useDeferredValue, useState } from "react"

interface UseCourses {
  courses: CourseWithCounts[]
  isLoading: boolean
  error: Error | null
  search: string
  status: FilterStatus
  setSearch: (value: string) => void
  setStatus: (status: FilterStatus) => void
  refetch: () => void
}

export function useCourses(): UseCourses {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<FilterStatus>(ALL_VALUE)

  const deferredSearch = useDeferredValue(search)

  const queryParams = {
    search: deferredSearch || undefined,
    status: status === ALL_VALUE ? undefined : status,
  }

  const [data, { isLoading, error, refetch }] = useQuery(getCourses, queryParams, {
    suspense: false,
    staleTime: 1000,
  })

  const handleSetSearch = useCallback((value: string) => {
    setSearch(value)
  }, [])

  const handleSetStatus = useCallback((value: FilterStatus) => {
    setStatus(value)
  }, [])

  const handleRefetch = useCallback(() => {
    void refetch()
  }, [refetch])

  return {
    courses: data ?? [],
    isLoading,
    error: error,
    search,
    status,
    setSearch: handleSetSearch,
    setStatus: handleSetStatus,
    refetch: handleRefetch,
  }
}
