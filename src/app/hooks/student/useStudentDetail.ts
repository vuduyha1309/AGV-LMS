import { useStudentLearning } from "@/app/hooks/student/useStudentLearning"
import { useStudentStats } from "@/app/hooks/student/useStudentStats"
import { useEffect, useMemo, useState } from "react"

export const useStudentDetailLogic = () => {
  const { student, courses, activityLogs, isLoading, isNotFound, isEmpty } = useStudentLearning()

  const [selectedCourseId, setSelectedCourseId] = useState<string>("")
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    if (courses.length > 0 && !selectedCourseId) {
      setSelectedCourseId(courses[0].id)
    }
  }, [courses, selectedCourseId])

  const activeCourse = useMemo(() => {
    return courses.find((c) => c.id === selectedCourseId) || courses[0] || null
  }, [courses, selectedCourseId])

  const statsData = useStudentStats({
    currentCourse: activeCourse,
    modules: activeCourse?.modules || [],
    assignments: activeCourse?.assignments || [],
    courses,
    activityLogs,
  })

  return {
    student,
    courses,
    activeCourse,
    statsData,
    selectedCourseId,
    setSelectedCourseId,
    uiState: {
      isLoading,
      isNotFound,
      isEmpty,
      isMounted,
    },
  }
}
