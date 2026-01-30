import getFullActivities from "@/app/(dashboard)/data/queries/dashboard/get-full-activities.query"
import { formatActivityItem } from "@/lib/helpers/activity-helper"
import { useQuery } from "@blitzjs/rpc"
import { useMemo, useState } from "react"

const ITEMS_PER_PAGE = 10

export const useActivityHistory = (isOpen: boolean) => {
  const [page, setPage] = useState(0)

  const [data, { isLoading }] = useQuery(
    getFullActivities,
    {
      skip: page * ITEMS_PER_PAGE,
      take: ITEMS_PER_PAGE,
    },
    {
      enabled: isOpen,
      suspense: false,
      refetchOnWindowFocus: false,
    }
  )

  const totalCount = data?.totalCount ?? 0

  const activities = useMemo(() => {
    const rawItems = data?.items ?? []
    return rawItems.map(formatActivityItem)
  }, [data?.items])

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)
  const hasNext = page < totalPages - 1
  const hasPrev = page > 0

  const nextPage = () => {
    if (hasNext) setPage((p) => p + 1)
  }

  const prevPage = () => {
    if (hasPrev) setPage((p) => p - 1)
  }

  return {
    activities,
    pagination: {
      currentPage: page + 1,
      totalPages: totalPages || 1,
      totalCount,
      hasNext,
      hasPrev,
    },
    isLoading,
    nextPage,
    prevPage,
  }
}
