"use client"

import { CourseDetailData } from "@/app/(dashboard)/data/schema"
import { useLessonComplete } from "@/app/hooks/lesson/useLessonComplete"
import { STUDENT_ROUTES } from "@/lib/constants"
import { Lesson } from "@prisma/client"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useCallback, useMemo, useState } from "react"

interface UseLessonViewerProps {
  course: CourseDetailData | null
  courseId: string
  lessonId: string
  setSelectedLesson: (lesson: Lesson | null) => void
}

export function useLessonViewer({
  course,
  courseId,
  lessonId,
  setSelectedLesson,
}: UseLessonViewerProps) {
  const router = useRouter()
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  // Flatten all lessons
  const allLessons = useMemo(() => {
    if (!course) return []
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
  const hasPrevious = currentIndex > 0
  const hasNext = currentIndex < totalLessons - 1

  // Completion percentage
  const completionPercent = useMemo(() => {
    if (totalLessons === 0) return 0
    return Math.round(((currentIndex + 1) / totalLessons) * 100)
  }, [currentIndex, totalLessons])

  // Navigation: Previous
  const handlePrevious = useCallback(() => {
    if (hasPrevious) {
      const prevLesson = allLessons[currentIndex - 1]
      setSelectedLesson(prevLesson)
      router.push(STUDENT_ROUTES.LESSONS.VIEW(courseId, prevLesson.id) as Route)
    }
  }, [hasPrevious, allLessons, currentIndex, setSelectedLesson, router, courseId])

  // Navigation: Next
  const handleNext = useCallback(() => {
    if (hasNext) {
      const nextLesson = allLessons[currentIndex + 1]
      setSelectedLesson(nextLesson)
      router.push(STUDENT_ROUTES.LESSONS.VIEW(courseId, nextLesson.id) as Route)
    }
  }, [hasNext, allLessons, currentIndex, setSelectedLesson, router, courseId])

  // Select lesson from sidebar
  const handleSelectLesson = useCallback(
    (selectedLessonId: string) => {
      const lesson = allLessons.find((l) => l.id === selectedLessonId)
      if (lesson) {
        setSelectedLesson(lesson)
      }
    },
    [allLessons, setSelectedLesson]
  )

  // Complete lesson - use shared hook
  const { handleComplete, isCompleting } = useLessonComplete({
    lessonId,
    onSuccess: hasNext ? handleNext : undefined,
  })

  // Toggle sidebar
  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((prev) => !prev)
  }, [])

  return {
    // State
    isSidebarOpen,
    isCompleting,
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
