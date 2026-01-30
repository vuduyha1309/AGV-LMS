import { STUDENT_ROUTES } from "@/lib/constants"
import { useTimeAgo } from "@/lib/hooks/common"
import { EnrolledCourse } from "@/lib/types/course.types"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useCallback, useMemo } from "react"

const DEFAULT_IMAGE = "https://picsum.photos/400/225?random=1"

export function useStudentCourseCard(course: EnrolledCourse) {
  const router = useRouter()

  const imageUrl = useMemo(() => course.imageUrl || DEFAULT_IMAGE, [course.imageUrl])
  const timeAgo = useTimeAgo(course.lastActiveAt)

  const handleClick = useCallback(() => {
    router.push(STUDENT_ROUTES.COURSES.VIEW(course.courseId) as Route)
  }, [router, course.courseId])

  return { imageUrl, handleClick, timeAgo }
}
