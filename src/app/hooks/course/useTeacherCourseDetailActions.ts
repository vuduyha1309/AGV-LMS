import { TEACHER_ROUTES } from "@/lib/constants"
import { CourseDetailData } from "@/lib/types/course.types"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useCallback, useMemo } from "react"

interface UseTeacherCourseDetailActionsProps {
  courseId: string
  course: Omit<CourseDetailData, "enrollment"> | null
  selectedLessonId?: string
  selectedAssignmentId?: string
}

export function useTeacherCourseDetailActions({
  courseId,
  course,
  selectedLessonId,
  selectedAssignmentId,
}: UseTeacherCourseDetailActionsProps) {
  const router = useRouter()

  const handleLessonClick = useCallback(() => {
    if (selectedLessonId) {
      router.push(TEACHER_ROUTES.LESSONS.VIEW(courseId, selectedLessonId) as Route)
    }
  }, [router, courseId, selectedLessonId])

  const handleEditClick = useCallback(() => {
    router.push(TEACHER_ROUTES.COURSES.EDIT(courseId) as Route)
  }, [router, courseId])

  const handleStudentsClick = useCallback(() => {
    router.push(TEACHER_ROUTES.COURSES.STUDENTS(courseId) as Route)
  }, [router, courseId])

  const handleGradebookClick = useCallback(() => {
    router.push(TEACHER_ROUTES.COURSES.GRADEBOOK(courseId) as Route)
  }, [router, courseId])

  const handleAssignmentClick = useCallback(() => {
    if (selectedAssignmentId) {
      router.push(TEACHER_ROUTES.ASSIGNMENT.VIEW(selectedAssignmentId) as Route)
    }
  }, [router, selectedAssignmentId])

  const courseData = useMemo((): CourseDetailData | null => {
    if (!course) return null
    return { ...course, enrollment: null } as CourseDetailData
  }, [course])

  return {
    handleLessonClick,
    handleEditClick,
    handleStudentsClick,
    handleGradebookClick,
    handleAssignmentClick,
    courseData,
  }
}
