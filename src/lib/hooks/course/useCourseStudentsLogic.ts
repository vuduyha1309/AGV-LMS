import { ARRAY_LENGTH } from "@/lib/constants"
import { useCourseDetail, useCourseStudents } from "@/lib/hooks/course"
import { useEnrollStudents } from "@/lib/hooks/enrollment"

interface UseCourseStudentsLogicProps {
  courseId: string
}

export function useCourseStudentsLogic({ courseId }: UseCourseStudentsLogicProps) {
  const { course, error } = useCourseDetail(courseId)

  const {
    students,
    stats,
    isEmpty,
    isNotFound,
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    refetch: refetchStudents,
  } = useCourseStudents({ courseId })

  const {
    isOpen: isModalOpen,
    openModal,
    closeModal,
    searchTerm: modalSearchTerm,
    setSearchTerm: setModalSearchTerm,
    students: availableStudents,
    selectedIds,
    toggleSelect,
    isLoading: isLoadingAvailable,
    isEnrolling,
    handleEnroll,
    selectedCount,
  } = useEnrollStudents({ courseId, onSuccess: refetchStudents })

  // Max Students Validation
  const maxStudents = course?.maxStudents
  const currentStudents = course?._count.enrollments ?? ARRAY_LENGTH.EMPTY
  const isValuesFull = maxStudents ? currentStudents >= maxStudents : false
  const remainingSlots = maxStudents
    ? Math.max(ARRAY_LENGTH.EMPTY, maxStudents - currentStudents)
    : Infinity

  const isExceedLimit = selectedCount > remainingSlots

  return {
    // Data
    course,
    error,
    students,
    stats,
    isEmpty,
    isNotFound,

    // Limits
    maxStudents,
    currentStudents,
    isFull: isValuesFull,
    isExceedLimit,
    remainingSlots,

    // Filters & Search
    searchTerm,
    activeFilter,

    // Modal & Enrollment
    isModalOpen,
    modalSearchTerm,
    availableStudents,
    selectedIds,
    isLoadingAvailable,
    isEnrolling,
    selectedCount,

    // Actions
    setSearchTerm,
    setActiveFilter,
    openModal,
    closeModal,
    setModalSearchTerm,
    toggleSelect,
    handleEnroll,
    refetchStudents,
  }
}
