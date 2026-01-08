"use client"

import { useParam } from "@blitzjs/next"
import { useQuery } from "@blitzjs/rpc"
import getStudentLearningDetails from "@/students/queries/get-studentlearningdetails.query"

export const useStudentLearning = () => {
  const studentId = useParam("studentId", "string")

  const [data, { error, isLoading }] = useQuery(
    getStudentLearningDetails,
    { studentId: studentId || "" },
    {
      retry: false,
      refetchOnWindowFocus: false,
      enabled: !!studentId,
      suspense: false, // 👈 QUAN TRỌNG: Thêm dòng này để chặn lỗi crash màn hình
    }
  )

  // Khi tắt suspense, ta cần tự check loading
  const isGlobalLoading = isLoading || !studentId

  // Logic xác định lỗi
  const isNotFound = !!error || (!isGlobalLoading && !data)

  const isEmpty = !isNotFound && (!data?.courses || data.courses.length === 0)
  const currentCourse = data?.courses?.[0] || null
  const student = data?.student || null

  return {
    student,
    currentCourse,
    isNotFound,
    isEmpty,
    isLoading: isGlobalLoading,
    error,
  }
}
