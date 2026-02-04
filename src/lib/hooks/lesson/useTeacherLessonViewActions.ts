import { TEACHER_ROUTES } from "@/lib/constants"
import { CourseDetailData } from "@/lib/types/course.types"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useCallback, useMemo } from "react"

interface UseTeacherLessonViewActionsProps {
  courseId: string
  course: Omit<CourseDetailData, "enrollment"> | null
  onNavigate?: (lessonId: string) => void
}

export function useTeacherLessonViewActions({
  courseId,
  course,
  onNavigate,
}: UseTeacherLessonViewActionsProps) {
  const router = useRouter()

  const handleNavigateToLesson = useCallback(
    (targetLessonId: string) => {
      // Update local state if callback provided
      onNavigate?.(targetLessonId)
      const url = TEACHER_ROUTES.LESSONS.VIEW(courseId, targetLessonId)
      window.history.replaceState({ ...window.history.state, as: url, url }, "", url)
    },
    [courseId, onNavigate]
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
