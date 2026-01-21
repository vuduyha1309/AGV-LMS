"use client"

import getStudentCourseDetail from "@/app/(dashboard)/data/queries/course/get-student-course-detail.query"
import { CourseDetailTab } from "@/app/hooks/course/useCourseDetail"
import { ARRAY_LENGTH, COURSE_DETAIL_TABS } from "@/lib/constants"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"
import { useQuery } from "@blitzjs/rpc"
import { useSearchParams } from "next/navigation"
import { useCallback, useMemo, useState } from "react"

interface UseStudentCourseDetail {
  course: CourseDetailData | null
  isLoading: boolean
  error: Error | null
  refetch: () => void
  markLessonAsCompleted: (lessonId: string) => void
  // Lesson selection
  selectedLesson: LessonDetail | null
  setSelectedLesson: (lesson: LessonDetail | null) => void
  // Tab management
  activeTab: CourseDetailTab
  setActiveTab: (tab: CourseDetailTab) => void
  viewDiscussion: () => void
  // Focus mode
  isFocusMode: boolean
  setFocusMode: (value: boolean) => void
  toggleFocusMode: () => void
  // Navigation
  goToNextLesson: () => void
  goToPreviousLesson: () => void
  currentLessonIndex: number
  totalLessons: number
}

export function useStudentCourseDetail(courseId: string): UseStudentCourseDetail {
  const searchParams = useSearchParams()
  const tabFromUrl = searchParams.get("tab") as CourseDetailTab | null
  const [selectedLesson, setSelectedLesson] = useState<LessonDetail | null>(null)
  const [activeTab, setActiveTab] = useState<CourseDetailTab>(
    tabFromUrl || COURSE_DETAIL_TABS.CONTENT.value
  )
  const [isFocusMode, setFocusMode] = useState(false)

  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(new Set())

  const [data, { isLoading, error, refetch }] = useQuery(
    getStudentCourseDetail,
    { courseId },
    {
      suspense: false,
      staleTime: 1000,
    }
  )

  const courseWithCompletedLessons = useMemo(() => {
    if (!data) return null

    return {
      ...data,
      modules: data.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) => ({
          ...lesson,
          userProgress: completedLessonIds.has(lesson.id)
            ? [{ isCompleted: true }]
            : lesson.userProgress,
        })),
      })),
    }
  }, [data, completedLessonIds])

  // Get all lessons flattened
  const allLessons = useMemo(() => {
    return courseWithCompletedLessons?.modules.flatMap((m) => m.lessons) || []
  }, [courseWithCompletedLessons])

  const currentLessonIndex = selectedLesson
    ? allLessons.findIndex((l) => l.id === selectedLesson.id)
    : -1

  // Auto-select first lesson on load
  if (data && !selectedLesson && allLessons.length > ARRAY_LENGTH.HAS_ITEMS) {
    setSelectedLesson(allLessons[0] ?? null)
  }

  const handleRefetch = useCallback(() => {
    void refetch()
  }, [refetch])

  // Optimistic update: mark lesson as completed locally
  const markLessonAsCompleted = useCallback((lessonId: string) => {
    setCompletedLessonIds((prev) => new Set(prev).add(lessonId))
  }, [])

  const handleSetSelectedLesson = useCallback((lesson: LessonDetail | null) => {
    setSelectedLesson(lesson)
  }, [])

  const handleSetActiveTab = useCallback((tab: CourseDetailTab) => {
    setActiveTab(tab)
  }, [])

  const viewDiscussion = useCallback(() => {
    setActiveTab(COURSE_DETAIL_TABS.DISCUSSION.value)
  }, [])

  const toggleFocusMode = useCallback(() => {
    setFocusMode((prev) => !prev)
  }, [])

  const goToNextLesson = useCallback(() => {
    if (currentLessonIndex < allLessons.length - 1) {
      setSelectedLesson(allLessons[currentLessonIndex + 1] ?? null)
    }
  }, [allLessons, currentLessonIndex])

  const goToPreviousLesson = useCallback(() => {
    if (currentLessonIndex > ARRAY_LENGTH.HAS_ITEMS) {
      setSelectedLesson(allLessons[currentLessonIndex - 1] ?? null)
    }
  }, [allLessons, currentLessonIndex])

  return {
    course: courseWithCompletedLessons,
    isLoading,
    error: error ?? null,
    refetch: handleRefetch,
    markLessonAsCompleted,
    selectedLesson,
    setSelectedLesson: handleSetSelectedLesson,
    activeTab,
    setActiveTab: handleSetActiveTab,
    viewDiscussion,
    isFocusMode,
    setFocusMode,
    toggleFocusMode,
    goToNextLesson,
    goToPreviousLesson,
    currentLessonIndex: currentLessonIndex + 1,
    totalLessons: allLessons.length,
  }
}
