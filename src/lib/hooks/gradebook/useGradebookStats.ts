"use client"

import getGradebookStats from "@/app/(dashboard)/data/queries/course/get-gradebook-stats.query"
import { DEFAULT_STATS } from "@/lib/constants"
import { useQuery } from "@blitzjs/rpc"

interface UseGradebookStatsProps {
  courseId: string
}

export function useGradebookStats({ courseId }: UseGradebookStatsProps) {
  const [stats, { isLoading, error, refetch }] = useQuery(
    getGradebookStats,
    { courseId },
    {
      suspense: false,
      staleTime: 1000 * 60 * 5,
    }
  )

  return {
    stats: stats ?? { ...DEFAULT_STATS, totalStudents: 0 },
    isLoading,
    error,
    refetch,
  }
}
