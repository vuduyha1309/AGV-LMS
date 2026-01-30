import getGradebookAssignments from "@/app/(dashboard)/data/queries/course/get-gradebook-assignments.query"
import { ARRAY_LENGTH, AUTOSAVE_CONFIG, TEACHER_ROUTES } from "@/lib/constants"
import { useDebounce } from "@/lib/hooks/common"
import { useQuery } from "@blitzjs/rpc"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useCallback, useState } from "react"

interface UseGradebookAssignmentsProps {
  courseId: string
}

export function useGradebookAssignments({ courseId }: UseGradebookAssignmentsProps) {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const debouncedSearch = useDebounce(searchTerm, AUTOSAVE_CONFIG.DEBOUNCE_MS)

  const [assignments, { isLoading, error, refetch }] = useQuery(
    getGradebookAssignments,
    { courseId, search: debouncedSearch || undefined },
    { suspense: false, staleTime: 0 }
  )

  const isEmpty =
    (assignments?.length ?? ARRAY_LENGTH.EMPTY) === ARRAY_LENGTH.EMPTY && !debouncedSearch
  const isNotFound =
    debouncedSearch.length > ARRAY_LENGTH.HAS_ITEMS &&
    (assignments?.length ?? ARRAY_LENGTH.EMPTY) === ARRAY_LENGTH.EMPTY

  const handleViewAssignmentDetail = useCallback(
    (assignmentId: string) => {
      router.push(TEACHER_ROUTES.ASSIGNMENT.VIEW(assignmentId) as Route)
    },
    [router]
  )

  return {
    assignments: assignments ?? [],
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
