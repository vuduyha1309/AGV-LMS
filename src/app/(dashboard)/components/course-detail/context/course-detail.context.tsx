"use client"

import { COURSE_DETAIL_TABS, TEACHER_ROUTES } from "@/lib/constants"
import { useCourseDetail, useDiscussion } from "@/lib/hooks"
import { UserRole } from "@prisma/client"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { createContext, ReactNode, useCallback, useContext, useMemo } from "react"

type CourseDetailContextType = ReturnType<typeof useCourseDetail> &
  ReturnType<typeof useDiscussion> & {
    courseId: string
    viewDiscussion: () => void
    viewDiscussionOut: () => void
    viewCourseDetail: () => void
  }

const CourseDetailContext = createContext<CourseDetailContextType | null>(null)

interface CourseDetailProviderProps {
  children: ReactNode
  courseId: string
}

export function CourseDetailProvider({ children, courseId }: CourseDetailProviderProps) {
  const router = useRouter()
  const courseDetail = useCourseDetail(courseId)
  const discussion = useDiscussion({ courseId, role: UserRole.TEACHER })

  const viewDiscussion = useCallback(() => {
    courseDetail.setActiveTab(COURSE_DETAIL_TABS.DISCUSSION.value)
  }, [courseDetail])

  const viewDiscussionOut = useCallback(() => {
    router.push(
      `${TEACHER_ROUTES.COURSES.VIEW(courseId)}?tab=${COURSE_DETAIL_TABS.DISCUSSION.value}` as Route
    )
  }, [courseId, router])

  const viewCourseDetail = useCallback(() => {
    router.push(TEACHER_ROUTES.COURSES.VIEW(courseId) as Route)
  }, [courseId, router])

  const value: CourseDetailContextType = useMemo(
    () => ({
      ...courseDetail,
      ...discussion,
      courseId,
      viewDiscussion,
      viewDiscussionOut,
      viewCourseDetail,
    }),
    [courseDetail, discussion, courseId, viewDiscussion, viewDiscussionOut, viewCourseDetail]
  )

  return <CourseDetailContext.Provider value={value}>{children}</CourseDetailContext.Provider>
}

export function useCourseDetailContext() {
  const context = useContext(CourseDetailContext)
  if (!context) {
    throw new Error("useCourseDetailContext must be used within a CourseDetailProvider")
  }
  return context
}
