"use client"

import getNotificationDetail from "@/app/(dashboard)/data/queries/notification/get-notification-detail.query"
import { NotificationDetailData } from "@/lib/types/notification.types"
import { useQuery } from "@blitzjs/rpc"

interface UseNotificationDetailReturn {
  notification: NotificationDetailData | null
  isLoading: boolean
}

export function useNotificationDetail(id: string): UseNotificationDetailReturn {
  const [data, { isLoading }] = useQuery(
    getNotificationDetail,
    { id },
    {
      suspense: false,
    }
  )

  return {
    notification: data as NotificationDetailData | null,
    isLoading,
  }
}
