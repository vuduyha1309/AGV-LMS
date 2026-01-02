import { useState } from "react"
import { usePaginatedQuery } from "@blitzjs/rpc"
import getTeacherCourses from "@/app/courses/queries/getTeacherCourses"

type CourseStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED"

export const useTeacherCourses = () => {
  const ITEMS_PER_PAGE = 20

  const [page, setPage] = useState(0)
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<CourseStatus | "">("")

  const [
    { items, hasMore, count } = { items: [], hasMore: false, count: 0 },
    { isLoading, isPlaceholderData, refetch },
  ] = usePaginatedQuery(getTeacherCourses, {
    skip: page * ITEMS_PER_PAGE,
    limit: ITEMS_PER_PAGE,
    search,
    status: status === "" ? undefined : (status as CourseStatus),
  })

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(0)
  }

  const handleStatusChange = (value: string) => {
    setStatus(value as CourseStatus | "")
    setPage(0)
  }

  const nextPage = () => {
    if (hasMore) setPage((p) => p + 1)
  }
  const prevPage = () => {
    setPage((p) => Math.max(0, p - 1))
  }
  const goToPage = (newPage: number) => setPage(newPage)

  return {
    courses: items,
    totalCount: count,
    isLoading,

    isPreviousData: isPlaceholderData,
    page,
    hasMore,
    search,
    status,
    setSearch: handleSearchChange,
    setStatus: handleStatusChange,
    nextPage,
    prevPage,
    goToPage,
    refresh: refetch,
  }
}
