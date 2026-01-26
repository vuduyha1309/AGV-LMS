"use client"

import getStudentLearningDetails from "@/app/(dashboard)/data/queries/students/get-studentlearningdetails.query"
import { useQuery } from "@blitzjs/rpc"
import { useParams } from "next/navigation"

export const useStudentLearning = () => {
  const params = useParams()
  const studentId = typeof params?.studentId === "string" ? params.studentId : ""

  const [data, { error, isLoading }] = useQuery(
    getStudentLearningDetails,
    { studentId },
    {
      retry: false,
      refetchOnWindowFocus: false,
      enabled: !!studentId,
      suspense: false,
    }
  )

  const isGlobalLoading = isLoading || !studentId
  const isNotFound = !!error || (!isGlobalLoading && !data)

  const courses = data?.courses || []

  const activityLogs = data?.activityLogs || []

  const hasCourse = courses.length > 0
  const isEmpty = !isNotFound && !hasCourse

  const currentCourse = hasCourse ? courses[0] : null
  const student = data?.student || null

  return {
    student,
    courses,
    activityLogs,
    currentCourse,
    modules: currentCourse?.modules || [],
    assignments: currentCourse?.assignments || [],
    isNotFound,
    isEmpty,
    isLoading: isGlobalLoading,
    error,
  }
}
