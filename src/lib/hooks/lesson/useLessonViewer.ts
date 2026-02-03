import { ARRAY_LENGTH } from "@/lib/constants"
import { isAssignmentLesson } from "@/lib/helpers/lesson-type.helpers"
import { useLessonCompletion } from "@/lib/hooks/lesson/useLessonCompletion"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"
import { useCallback, useMemo, useState } from "react"

interface UseLessonViewerProps {
  course: CourseDetailData | null
  lessonId: string
  setSelectedLesson: (lesson: LessonDetail | null) => void
  onNavigateToLesson: (lessonId: string) => void
  onMarkComplete?: (lessonId: string) => void
}

import { useLessonObserver } from "@/lib/hooks/lesson/useLessonObserver"

export function useLessonViewer({
  course,
  lessonId,
  setSelectedLesson,
  onNavigateToLesson,
  onMarkComplete,
}: UseLessonViewerProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isFooterVisible, setIsFooterVisible] = useState(true)
  const { bottomRef, isAtBottom } = useLessonObserver()

  // Flatten all lessons
  const allLessons = useMemo(() => {
    if (!course || !course.modules) return []

    return course.modules.flatMap((m) => m.lessons)
  }, [course])

  // Find current lesson
  const currentLesson = useMemo(() => {
    return allLessons.find((l) => l.id === lessonId) ?? null
  }, [allLessons, lessonId])

  // Current index
  const currentIndex = useMemo(() => {
    return allLessons.findIndex((l) => l.id === lessonId)
  }, [allLessons, lessonId])

  const totalLessons = allLessons.length
  const hasPrevious = currentIndex > ARRAY_LENGTH.HAS_ITEMS

  // Check if next lesson exists AND is not locked
  const nextLesson = currentIndex < totalLessons - 1 ? allLessons[currentIndex + 1] : null
  const hasNext = nextLesson !== null && !nextLesson.isLocked

  // Completion percentage
  const completionPercent = useMemo(() => {
    if (totalLessons === ARRAY_LENGTH.EMPTY) return ARRAY_LENGTH.EMPTY
    return Math.round(((currentIndex + 1) / totalLessons) * 100)
  }, [currentIndex, totalLessons])

  // Derived state
  const isStudent = !!course?.enrollment
  const isAssignment = currentLesson ? isAssignmentLesson(currentLesson.type) : false

  // Navigation: Previous
  const handlePrevious = useCallback(() => {
    if (hasPrevious) {
      const prevLesson = allLessons[currentIndex - 1]
      setSelectedLesson(prevLesson)
      onNavigateToLesson(prevLesson.id)
    }
  }, [hasPrevious, allLessons, currentIndex, setSelectedLesson, onNavigateToLesson])

  // Navigation: Next
  const handleNext = useCallback(() => {
    if (hasNext && nextLesson) {
      setSelectedLesson(nextLesson)
      onNavigateToLesson(nextLesson.id)
    }
  }, [hasNext, nextLesson, setSelectedLesson, onNavigateToLesson])

  // Select lesson from sidebar
  const handleSelectLesson = useCallback(
    (selectedLessonId: string) => {
      const lesson = allLessons.find((l) => l.id === selectedLessonId)
      if (lesson && !lesson.isLocked) {
        setSelectedLesson(lesson)
        onNavigateToLesson(selectedLessonId)
      }
    },
    [allLessons, setSelectedLesson, onNavigateToLesson]
  )

  // Complete lesson
  const { handleComplete, isCompleting, isCompleted } = useLessonCompletion({
    lesson: currentLesson,
    onMarkComplete: async (completedLessonId) => {
      // Update optimistic state
      onMarkComplete?.(completedLessonId)
      // Navigate to next if available
      if (nextLesson) {
        setSelectedLesson(nextLesson)
        onNavigateToLesson(nextLesson.id)
      }
    },
  })

  // Toggle sidebar
  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((prev) => !prev)
  }, [])

  // Toggle footer
  const toggleFooter = useCallback(() => {
    setIsFooterVisible((prev) => !prev)
  }, [])

  // Complete and navigate to next
  const handleCompleteAndNext = useCallback(() => {
    if (isStudent && !isCompleted && !isAssignment) {
      handleComplete()
    } else {
      handleNext()
    }
  }, [isStudent, isCompleted, isAssignment, handleComplete, handleNext])

  return {
    // State
    isSidebarOpen,
    isFooterVisible,
    isCompleting,
    isCompleted,
    currentLesson,
    currentIndex,
    totalLessons,
    completionPercent,
    hasPrevious,
    hasNext,
    // Actions
    handlePrevious,
    handleNext,
    handleSelectLesson,
    handleComplete,
    handleCompleteAndNext,
    toggleSidebar,
    toggleFooter,
    bottomRef,
    isAtBottom,
    isStudent,
    isAssignment,
  }
}
