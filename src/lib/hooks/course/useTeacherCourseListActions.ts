import { TEACHER_ROUTES } from "@/lib/constants"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useCallback } from "react"

export function useTeacherCourseListActions() {
  const router = useRouter()

  const handleCreateCourse = useCallback(() => {
    router.push(TEACHER_ROUTES.COURSES.CREATE)
  }, [router])

  const handleEditCourse = useCallback(
    (id: string) => {
      router.push(TEACHER_ROUTES.COURSES.EDIT(id) as Route)
    },
    [router]
  )

  const handleViewCourse = useCallback(
    (id: string) => {
      router.push(TEACHER_ROUTES.COURSES.VIEW(id) as Route)
    },
    [router]
  )

  return { handleCreateCourse, handleEditCourse, handleViewCourse }
}
