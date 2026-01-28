"use client"

import getStudentActivityLogs from "@/app/(dashboard)/data/queries/students/get-student-activity-logs.query"
import getStudentCourseProgress from "@/app/(dashboard)/data/queries/students/get-student-course-progress.query"
import getStudentProfileDetails from "@/app/(dashboard)/data/queries/students/get-student-profile-details.query"
import { useQuery } from "@blitzjs/rpc"
import { useParams } from "next/navigation"

export const useStudentLearning = () => {
  const params = useParams()
  const studentId = typeof params?.studentId === "string" ? params.studentId : ""

  const [student, { isLoading: l1, error: e1 }] = useQuery(
    getStudentProfileDetails,
    { studentId },
    { enabled: !!studentId, suspense: false, refetchOnWindowFocus: false }
  )

  const [courses, { isLoading: l2, error: e2 }] = useQuery(
    getStudentCourseProgress,
    { studentId },
    { enabled: !!studentId, suspense: false, refetchOnWindowFocus: false }
  )

  const [activityLogs, { isLoading: l3 }] = useQuery(
    getStudentActivityLogs,
    { studentId },
    { enabled: !!studentId, suspense: false, refetchOnWindowFocus: false }
  )

  const isGlobalLoading = l1 || l2 || l3 || !studentId
  const isNotFound = !!e1 || !!e2 || (!isGlobalLoading && !student)

  const safeCourses = courses || []
  const hasCourse = safeCourses.length > 0
  const isEmpty = !isNotFound && !hasCourse

  const currentCourse = hasCourse ? safeCourses[0] : null

  return {
    student: student || null,
    courses: safeCourses,
    activityLogs: activityLogs || [],
    currentCourse,
    modules: currentCourse?.modules || [],
    assignments: currentCourse?.assignments || [],
    isNotFound,
    isEmpty,
    isLoading: isGlobalLoading,
    error: e1 || e2,
  }
}
