import getCourseGradebook from "@/app/(dashboard)/data/queries/course/get-course-gradebook.query"
import { ARRAY_LENGTH, AUTOSAVE_CONFIG, DEFAULT_STATS, TEACHER_ROUTES } from "@/lib/constants"
import { useDebounce } from "@/lib/hooks/common"
import { useQuery } from "@blitzjs/rpc"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface UseCourseGradebookProps {
  courseId: string
}

export function useCourseGradebook({ courseId }: UseCourseGradebookProps) {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const debouncedSearch = useDebounce(searchTerm, AUTOSAVE_CONFIG.DEBOUNCE_MS)

  const [data, { isLoading, error, refetch }] = useQuery(
    getCourseGradebook,
    { courseId, search: debouncedSearch || undefined },
    { suspense: false, staleTime: 0 }
  )

  const isEmpty =
    (data?.gradebookData.assignments.length ?? ARRAY_LENGTH.EMPTY) === ARRAY_LENGTH.EMPTY &&
    !debouncedSearch
  const isNotFound =
    debouncedSearch.length > ARRAY_LENGTH.HAS_ITEMS &&
    (data?.gradebookData.assignments.length ?? ARRAY_LENGTH.EMPTY) === ARRAY_LENGTH.EMPTY

  const handleViewAssignmentDetail = (assignmentId: string) => {
    router.push(TEACHER_ROUTES.ASSIGNMENT.VIEW(assignmentId) as Route)
  }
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
    handleViewAssignmentDetail,
    refetch,
  }
}
