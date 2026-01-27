import markNotificationRead from "@/app/(dashboard)/data/mutations/notification/mark-notification-read.mutation"
import getNotificationDetail from "@/app/(dashboard)/data/queries/notification/get-notification-detail.query"
import { NotificationDetailData } from "@/lib/types/notification.types"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { useEffect, useRef } from "react"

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
  const [markReadMutation] = useMutation(markNotificationRead)
  const hasMarkedRead = useRef(false)

  useEffect(() => {
    if (data && !data.isRead && !hasMarkedRead.current) {
      hasMarkedRead.current = true
      void markReadMutation({ id: data.id })
    }
  }, [data, markReadMutation])

  return {
    notification: data as NotificationDetailData | null,
    isLoading,
  }
}
