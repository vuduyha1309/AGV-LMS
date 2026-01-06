"use client"

import getCourseDetail from "@/app/(dashboard)/data/queries/get-course-detail.query"
import { CourseDetailData } from "@/app/(dashboard)/data/schema"
import { COURSE_DETAIL_TABS } from "@/lib/constants"
import { useQuery } from "@blitzjs/rpc"
import { Lesson } from "@prisma/client"
import { useCallback, useEffect, useState } from "react"

export type CourseDetailTab = (typeof COURSE_DETAIL_TABS)[keyof typeof COURSE_DETAIL_TABS]["value"]

interface UseCourseDetail {
  course: CourseDetailData | null
  isLoading: boolean
  error: Error | null
  selectedLesson: Lesson | null
  activeTab: CourseDetailTab
  setSelectedLesson: (lesson: Lesson | null) => void
  setActiveTab: (tab: CourseDetailTab) => void
  refetch: () => void
}

export function useCourseDetail(courseId: string): UseCourseDetail {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [activeTab, setActiveTab] = useState<CourseDetailTab>(COURSE_DETAIL_TABS.CONTENT.value)

  const [data, { isLoading, error, refetch }] = useQuery(
    getCourseDetail,
    { courseId },
    {
      suspense: false,
      staleTime: 5000,
    }
  )

  useEffect(() => {
    if (data && data.modules.length > 0 && data.modules[0].lessons.length > 0) {
      if (!selectedLesson) {
        setSelectedLesson(data.modules[0].lessons[0])
      }
    }
  }, [data, selectedLesson])

  const handleSetSelectedLesson = useCallback((lesson: Lesson | null) => {
    setSelectedLesson(lesson)
  }, [])

  const handleSetActiveTab = useCallback((tab: CourseDetailTab) => {
    setActiveTab(tab)
  }, [])

  const handleRefetch = useCallback(() => {
    void refetch()
  }, [refetch])

  return {
    course: data ?? null,
    isLoading,
    error: error,
    selectedLesson,
    activeTab,
    setSelectedLesson: handleSetSelectedLesson,
    setActiveTab: handleSetActiveTab,
    refetch: handleRefetch,
  }
}
