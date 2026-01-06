import getTeacherCoursesQuery from "@/app/(dashboard)/data/queries/assigment/get-teacher-courses-for-assignment.query"
import { useQuery } from "@blitzjs/rpc"

export function useTeacherCourses() {
  const [courses, { isLoading }] = useQuery(getTeacherCoursesQuery, null)

  return {
    courses,
    isLoading,
  }
}
