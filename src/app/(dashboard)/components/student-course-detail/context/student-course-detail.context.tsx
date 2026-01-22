"use client"

import { useStudentCourseDetail } from "@/app/hooks/course"
import { useDiscussion } from "@/app/hooks/discussion"
import { COURSE_DETAIL_TABS, STUDENT_ROUTES } from "@/lib/constants"
import { UserRole } from "@prisma/client"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { createContext, ReactNode, useContext } from "react"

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

  const viewDiscussion = () => {
    studentCourseDetail.setActiveTab(COURSE_DETAIL_TABS.DISCUSSION.value)
  }

  const viewDiscussionOut = () => {
    router.push(
      `${STUDENT_ROUTES.COURSES.VIEW(courseId)}?tab=${COURSE_DETAIL_TABS.DISCUSSION.value}` as Route
    )
  }

  const viewCourseDetail = () => {
    router.push(STUDENT_ROUTES.COURSES.VIEW(courseId) as Route)
  }

  const value: StudentCourseDetailContextType = {
    ...studentCourseDetail,
    ...discussion,
    courseId,
    viewDiscussion,
    viewDiscussionOut,
    viewCourseDetail,
  }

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
