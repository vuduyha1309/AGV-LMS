import enrollStudents from "@/app/(dashboard)/data/queries/assigment/course/enroll-students.mutation"
import getAvailableStudents from "@/app/(dashboard)/data/queries/course/get-available-students.query"
import { ADD_STUDENT_MODAL, ARRAY_LENGTH, AUTOSAVE_CONFIG } from "@/lib/constants"
import { useDebounce } from "@/lib/hooks/common/useDebounce"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { useCallback, useMemo, useState } from "react"
import { toast } from "sonner"

interface UseEnrollStudentsProps {
  courseId: string
  onSuccess?: () => void
}

export function useEnrollStudents({ courseId, onSuccess }: UseEnrollStudentsProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  const debouncedSearchTerm = useDebounce(searchTerm, AUTOSAVE_CONFIG.DEBOUNCE_MS)

  const [availableStudents, { isLoading }] = useQuery(
    getAvailableStudents,
    { courseId, search: debouncedSearchTerm || undefined },
    { suspense: false, enabled: isOpen }
  )

  const [enrollMutation, { isPending: isEnrolling }] = useMutation(enrollStudents)

  // Filter by search term
  const filteredStudents = useMemo(() => {
    if (!availableStudents) return []
    return availableStudents
  }, [availableStudents])

  const toggleSelect = useCallback((studentId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(studentId)) {
        next.delete(studentId)
      } else {
        next.add(studentId)
      }
      return next
    })
  }, [])

  const handleEnroll = useCallback(async () => {
    if (selectedIds.size === ARRAY_LENGTH.EMPTY) return

    try {
      const result = await enrollMutation({
        courseId,
        studentIds: Array.from(selectedIds),
      })
      toast.success(ADD_STUDENT_MODAL.SUCCESS_MESSAGE(result.count))
      setSelectedIds(new Set())
      setSearchTerm("")
      setIsOpen(false)
      onSuccess?.()
    } catch (error) {
      console.error("Enroll error:", error)
      toast.error(ADD_STUDENT_MODAL.ERROR_MESSAGE)
    }
  }, [courseId, enrollMutation, onSuccess, selectedIds])

  const openModal = useCallback(() => {
    setIsOpen(true)
    setSelectedIds(new Set())
    setSearchTerm("")
  }, [])

  const closeModal = useCallback(() => {
    setIsOpen(false)
    setSelectedIds(new Set())
    setSearchTerm("")
  }, [])

  return {
    isOpen,
    openModal,
    closeModal,
    searchTerm,
    setSearchTerm,
    students: filteredStudents,
    selectedIds,
    toggleSelect,
    isLoading,
    isEnrolling,
    handleEnroll,
    selectedCount: selectedIds.size,
  }
}
