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
  refetch: () => Promise<void>
  markLessonAsCompleted: (lessonId: string) => void
}

export function useCourseDetail(courseId: string): UseCourseDetail {
  const searchParams = useSearchParams()
  const tabFromUrl = searchParams.get("tab") as CourseDetailTab | null

  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<CourseDetailTab>(
    tabFromUrl || COURSE_DETAIL_TABS.CONTENT.value
  )

  const [data, { isLoading, error, refetch }] = useQuery(
    getCourseDetail,
    { courseId },
    {
      suspense: false,
      staleTime: 1000,
    }
  )

  const allLessons = useMemo(() => {
    return data?.modules.flatMap((m) => m.lessons) || []
  }, [data])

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

  // Refetch to get updated lock status from server
  const handleRefetch = useCallback(async () => {
    await refetch()
  }, [refetch])

  // Mark lesson as completed and refetch to update lock status
  const markLessonAsCompleted = useCallback(() => {
    void refetch()
  }, [refetch])

  return {
    course: data ?? null,
    isLoading,
    error: error,
    selectedLesson,
    activeTab,
    setSelectedLesson: handleSetSelectedLesson,
    setActiveTab,
    refetch: handleRefetch,
    markLessonAsCompleted,
  }
}
