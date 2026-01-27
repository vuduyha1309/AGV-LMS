"use client"

import { COURSE_DETAIL_TABS, STUDENT_ROUTES } from "@/lib/constants"
import { useStudentCourseDetail } from "@/lib/hooks/course"
import { useDiscussion } from "@/lib/hooks/discussion"
import { UserRole } from "@prisma/client"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { createContext, ReactNode, useCallback, useContext, useMemo } from "react"

type StudentCourseDetailContextType = ReturnType<typeof useStudentCourseDetail> &
  ReturnType<typeof useDiscussion> & {
    courseId: string
    viewDiscussion: () => void
    viewDiscussionOut: () => void
    viewCourseDetail: () => void
  }

const StudentCourseDetailContext = createContext<StudentCourseDetailContextType | null>(null)

interface StudentCourseDetailProviderProps {
  children: ReactNode
  courseId: string
}

export function StudentCourseDetailProvider({
  children,
  courseId,
}: StudentCourseDetailProviderProps) {
  const router = useRouter()
  const studentCourseDetail = useStudentCourseDetail(courseId)
  const discussion = useDiscussion({ courseId, role: UserRole.STUDENT })

  const viewDiscussion = useCallback(() => {
    studentCourseDetail.setActiveTab(COURSE_DETAIL_TABS.DISCUSSION.value)
  }, [studentCourseDetail])

  const viewDiscussionOut = useCallback(() => {
    router.push(
      `${STUDENT_ROUTES.COURSES.VIEW(courseId)}?tab=${COURSE_DETAIL_TABS.DISCUSSION.value}` as Route
    )
  }, [courseId, router])

  const viewCourseDetail = useCallback(() => {
    router.push(STUDENT_ROUTES.COURSES.VIEW(courseId) as Route)
  }, [courseId, router])

  const value: StudentCourseDetailContextType = useMemo(
    () => ({
      ...studentCourseDetail,
      ...discussion,
      courseId,
      viewDiscussion,
      viewDiscussionOut,
      viewCourseDetail,
    }),
    [studentCourseDetail, discussion, courseId, viewDiscussion, viewDiscussionOut, viewCourseDetail]
  )

  return (
    <StudentCourseDetailContext.Provider value={value}>
      {children}
    </StudentCourseDetailContext.Provider>
  )
}

export function useStudentCourseDetailContext() {
  const context = useContext(StudentCourseDetailContext)
  if (!context) {
    throw new Error(
      "useStudentCourseDetailContext must be used within a StudentCourseDetailProvider"
    )
  }
  return context
}
