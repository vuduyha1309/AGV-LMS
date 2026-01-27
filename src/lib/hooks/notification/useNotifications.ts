import markNotificationsRead from "@/app/(dashboard)/data/mutations/notification/mark-notifications-read.mutation"
import getNotifications from "@/app/(dashboard)/data/queries/notification/get-notifications.query"
import { NotificationData } from "@/lib/types/notification.types"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { useCallback, useState } from "react"

interface UseNotificationsReturn {
  notifications: NotificationData[]
  totalCount: number
  isLoading: boolean
  hasUnread: boolean
  markAllAsRead: () => Promise<void>
  setPage: (page: number) => void
  page: number
  totalPages: number
  pageSize: number
}

export function useNotifications(initialTake = 10): UseNotificationsReturn {
  const [skip, setSkip] = useState(0)
  const [take] = useState(initialTake)

  const [data, { isLoading, refetch }] = useQuery(
    getNotifications,
    { skip, take },
    {
      suspense: false,
    }
  )
  const [markAllReadMutation] = useMutation(markNotificationsRead)

  const notifications: NotificationData[] = (data?.notifications ?? []) as NotificationData[]
  const totalCount = data?.totalCount ?? 0
  const hasUnread = notifications.some((n) => !n.isRead)

  const markAllAsRead = useCallback(async () => {
    await markAllReadMutation({})
    await refetch()
  }, [markAllReadMutation, refetch])

  const setPage = useCallback(
    (page: number) => {
      setSkip((page - 1) * take)
    },
    [take]
  )

  const totalPages = Math.ceil(totalCount / take)

  return {
    notifications,
    totalCount,
    totalPages,
    isLoading,
    hasUnread,
    markAllAsRead,
    setPage,
    page: Math.floor(skip / take) + 1,
    pageSize: take,
  }
}
