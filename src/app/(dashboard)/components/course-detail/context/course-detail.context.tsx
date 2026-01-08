"use client"

import { useCourseDetail, useDiscussion } from "@/app/hooks"
import { COURSE_DETAIL_TABS } from "@/lib/constants"
import { createContext, ReactNode, useContext } from "react"

type CourseDetailContextType = ReturnType<typeof useCourseDetail> &
  ReturnType<typeof useDiscussion> & {
    courseId: string
    viewDiscussion: () => void
  }

const CourseDetailContext = createContext<CourseDetailContextType | null>(null)

interface CourseDetailProviderProps {
  children: ReactNode
  courseId: string
}

export function CourseDetailProvider({ children, courseId }: CourseDetailProviderProps) {
  const courseDetail = useCourseDetail(courseId)
  const discussion = useDiscussion({ courseId })

  const viewDiscussion = () => {
    courseDetail.setActiveTab(COURSE_DETAIL_TABS.DISCUSSION.value)
  }

  const value: CourseDetailContextType = {
    ...courseDetail,
    ...discussion,
    courseId,
    viewDiscussion,
  }

  return <CourseDetailContext.Provider value={value}>{children}</CourseDetailContext.Provider>
}

export function useCourseDetailContext() {
  const context = useContext(CourseDetailContext)
  if (!context) {
    throw new Error("useCourseDetailContext must be used within a CourseDetailProvider")
  }
  return context
}
