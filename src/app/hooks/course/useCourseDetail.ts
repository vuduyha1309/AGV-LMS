"use client"

import getCourseDetail from "@/app/(dashboard)/data/queries/course/get-course-detail.query"
import { ARRAY_LENGTH, COURSE_DETAIL_TABS } from "@/lib/constants"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"
import { useQuery } from "@blitzjs/rpc"
import { useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useState } from "react"

export type CourseDetailTab = (typeof COURSE_DETAIL_TABS)[keyof typeof COURSE_DETAIL_TABS]["value"]

interface UseCourseDetail {
  course: Omit<CourseDetailData, "enrollment"> | null
  isLoading: boolean
  error: Error | null
  selectedLesson: LessonDetail | null
  activeTab: CourseDetailTab
  setSelectedLesson: (lesson: LessonDetail | null) => void
  setActiveTab: (tab: CourseDetailTab) => void
  refetch: () => void
  markLessonAsCompleted: (lessonId: string) => void
}

export function useCourseDetail(courseId: string): UseCourseDetail {
  const searchParams = useSearchParams()
  const tabFromUrl = searchParams.get("tab") as CourseDetailTab | null

  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<CourseDetailTab>(
    tabFromUrl || COURSE_DETAIL_TABS.CONTENT.value
  )

  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(new Set())

  const [data, { isLoading, error, refetch }] = useQuery(
    getCourseDetail,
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

  const allLessons = useMemo(() => {
    return courseWithCompletedLessons?.modules.flatMap((m) => m.lessons) || []
  }, [courseWithCompletedLessons])

  const selectedLesson = useMemo(() => {
    if (!selectedLessonId) return null
    return allLessons.find((l) => l.id === selectedLessonId) || null
  }, [allLessons, selectedLessonId])

  // Initialize selectedLessonId on first load
  useEffect(() => {
    if (
      data &&
      data.modules.length > ARRAY_LENGTH.HAS_ITEMS &&
      data.modules[0].lessons.length > ARRAY_LENGTH.HAS_ITEMS
    ) {
      if (!selectedLessonId) {
        setSelectedLessonId(data.modules[0].lessons[0].id)
      }
    }
  }, [data, selectedLessonId])

  const handleSetSelectedLesson = (lesson: LessonDetail | null) => {
    setSelectedLessonId(lesson?.id || null)
  }

  // Optimistic update: mark lesson as completed locally
  const markLessonAsCompleted = useCallback((lessonId: string) => {
    setCompletedLessonIds((prev) => new Set(prev).add(lessonId))
  }, [])

  return {
    course: courseWithCompletedLessons,
    isLoading,
    error: error,
    selectedLesson,
    activeTab,
    setSelectedLesson: handleSetSelectedLesson,
    setActiveTab,
    refetch: () => void refetch(),
    markLessonAsCompleted,
  }
}
