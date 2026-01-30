import getStudentCourses from "@/app/(dashboard)/data/queries/course/get-student-courses.query"
import { AUTOSAVE_CONFIG } from "@/lib/constants"
import { useDebounce } from "@/lib/hooks/common"
import { EnrolledCourse, StudentCourseFilterStatus } from "@/lib/types/course.types"
import { useQuery } from "@blitzjs/rpc"
import { useCallback, useState } from "react"

interface UseStudentCourses {
  courses: EnrolledCourse[]
  isLoading: boolean
  error: Error | null
  search: string
  status: StudentCourseFilterStatus
  setSearch: (value: string) => void
  setStatus: (status: StudentCourseFilterStatus) => void
  refetch: () => void
}

export function useStudentCourses(): UseStudentCourses {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<StudentCourseFilterStatus>(
    StudentCourseFilterStatus.IN_PROGRESS
  )

  const debouncedSearch = useDebounce(search, AUTOSAVE_CONFIG.DEBOUNCE_MS)

  const queryParams = {
    search: debouncedSearch || undefined,
    status: status === StudentCourseFilterStatus.ALL ? undefined : status,
  }

  const [data, { isLoading, error, refetch }] = useQuery(getStudentCourses, queryParams, {
    suspense: false,
    staleTime: 1000,
  })

  const handleSetSearch = useCallback((value: string) => {
    setSearch(value)
  }, [])

  const handleSetStatus = useCallback((value: StudentCourseFilterStatus) => {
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
