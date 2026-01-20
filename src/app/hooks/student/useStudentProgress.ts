import getStudentProgress from "@/app/(dashboard)/data/queries/learning_process/get-student-progress.query"
import { useQuery } from "@blitzjs/rpc"

export const useStudentProgress = () => {
  const [data, { isLoading, error }] = useQuery(getStudentProgress, undefined, {
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
    suspense: false,
  })

  const safeData = data || {
    overallProgress: 0,
    learningStreak: 0,
    courseDetails: [],
    recentGrades: [],
  }

  const hasData = !!data

  return {
    data: safeData,
    isLoading,
    isError: !!error,
    hasData,
  }
}
