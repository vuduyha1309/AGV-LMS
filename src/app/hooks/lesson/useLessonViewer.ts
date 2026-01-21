"use client"

import { useLessonCompletion } from "@/app/hooks/lesson/useLessonCompletion"
import { ARRAY_LENGTH } from "@/lib/constants"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"
import { useCallback, useMemo, useState } from "react"

interface UseLessonViewerProps {
  course: CourseDetailData | null
  lessonId: string
  setSelectedLesson: (lesson: LessonDetail | null) => void
  onNavigateToLesson: (lessonId: string) => void
  onMarkComplete?: (lessonId: string) => void
}

export function useLessonViewer({
  course,
  lessonId,
  setSelectedLesson,
  onNavigateToLesson,
  onMarkComplete,
}: UseLessonViewerProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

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
    onMarkComplete: (completedLessonId) => {
      // Update optimistic state
      onMarkComplete?.(completedLessonId)
      // Navigate to next if available
      if (hasNext) {
        handleNext()
      }
    },
  })

  // Toggle sidebar
  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((prev) => !prev)
  }, [])

  return {
    // State
    isSidebarOpen,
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
    toggleSidebar,
  }
}
