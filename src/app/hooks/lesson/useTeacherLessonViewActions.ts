import { TEACHER_ROUTES } from "@/lib/constants"
import { CourseDetailData } from "@/lib/types/course.types"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useCallback, useMemo } from "react"

interface UseTeacherLessonViewActionsProps {
  courseId: string
  course: Omit<CourseDetailData, "enrollment"> | null
}

export function useTeacherLessonViewActions({
  courseId,
  course,
}: UseTeacherLessonViewActionsProps) {
  const router = useRouter()

  const handleNavigateToLesson = useCallback(
    (targetLessonId: string) => {
      router.push(TEACHER_ROUTES.LESSONS.VIEW(courseId, targetLessonId) as Route)
    },
    [router, courseId]
  )

  const handleStartAssignment = useCallback(
    (assignmentId: string) => {
      router.push(TEACHER_ROUTES.ASSIGNMENT.VIEW(assignmentId) as Route)
    },
    [router]
  )

  const courseData = useMemo((): CourseDetailData | null => {
    if (!course) return null
    return { ...course, enrollment: null } as CourseDetailData
  }, [course])

  return { handleNavigateToLesson, handleStartAssignment, courseData }
}
