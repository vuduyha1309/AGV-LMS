"use client"

import getCourseStudents from "@/app/(dashboard)/data/queries/get-course-students.query"
import { DerivedEnrollmentStatus } from "@/app/(dashboard)/data/schema/course-students.schema"
import { useQuery } from "@blitzjs/rpc"
import { useMemo, useState } from "react"

interface UseCourseStudentsProps {
  courseId: string
}

export function useCourseStudents({ courseId }: UseCourseStudentsProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilter, setActiveFilter] = useState<DerivedEnrollmentStatus>(
    DerivedEnrollmentStatus.ActiveOnly
  )

  const [data, { isLoading, error, refetch }] = useQuery(
    getCourseStudents,
    { courseId, filter: activeFilter },
    { suspense: false, staleTime: 1000 }
  )

  // Filter by search term
  const filteredStudents = useMemo(() => {
    if (!data?.students) return []
    if (!searchTerm.trim()) return data.students

    const term = searchTerm.toLowerCase()
    return data.students.filter(
      (s) =>
        s.studentName?.toLowerCase().includes(term) ||
        s.studentEmail.toLowerCase().includes(term) ||
        s.studentCode.toLowerCase().includes(term)
    )
  }, [data?.students, searchTerm])

  const isEmpty = (data?.stats.total ?? 0) === 0
  const isNotFound = !isEmpty && filteredStudents.length === 0

  return {
    students: filteredStudents,
    stats: data?.stats ?? { total: 0, activeOnly: 0, inProgress: 0, completed: 0 },
    isLoading,
    error,
    isEmpty,
    isNotFound,
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    refetch,
  }
}
