"use client"

import markNotificationsRead from "@/app/(dashboard)/data/mutations/notification/mark-notifications-read.mutation"
import getNotifications from "@/app/(dashboard)/data/queries/notification/get-notifications.query"
import { NotificationData } from "@/lib/types/notification.types"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { useCallback } from "react"

interface UseNotificationsReturn {
  notifications: NotificationData[]
  isLoading: boolean
  hasUnread: boolean
  markAllAsRead: () => Promise<void>
}

export function useNotifications(): UseNotificationsReturn {
  const [data, { isLoading, refetch }] = useQuery(getNotifications, null, {
    suspense: false,
  })
  const [markAllReadMutation] = useMutation(markNotificationsRead)

  const notifications: NotificationData[] = (data ?? []) as NotificationData[]
  const hasUnread = notifications.some((n) => !n.isRead)

  const markAllAsRead = useCallback(async () => {
    await markAllReadMutation({})
    await refetch()
  }, [markAllReadMutation, refetch])

  return {
    notifications,
    isLoading,
    hasUnread,
    markAllAsRead,
  }
}
