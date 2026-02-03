import { NOTIFICATION_ICONS } from "@/lib/constants"
import {
  NOTIFICATION_COLOR_MAP,
  NOTIFICATION_TYPE_CONFIG,
} from "@/lib/constants/notification.constants"
import { useTimeAgo } from "@/lib/hooks/common"
import { NotificationData, NotificationDetailData } from "@/lib/types/notification.types"
import { NotificationType } from "@prisma/client"
import { useMemo } from "react"

interface UseNotificationProps {
  notification: NotificationData | NotificationDetailData | null
}

export function useNotification({ notification }: UseNotificationProps) {
  const timeAgo = useTimeAgo(notification?.createdAt ?? null)

  const config = useMemo(() => {
    if (!notification) return null
    const typeConfig = NOTIFICATION_TYPE_CONFIG[notification.type as NotificationType]
    const IconComponent = NOTIFICATION_ICONS[typeConfig.icon as keyof typeof NOTIFICATION_ICONS]
    const colorClass =
      NOTIFICATION_COLOR_MAP[typeConfig.color as keyof typeof NOTIFICATION_COLOR_MAP]

    return {
      IconComponent,
      colorClass,
      ...typeConfig,
    }
  }, [notification])

  const formattedFullTime = useMemo(() => {
    if (!notification) return ""
    return new Date(notification.createdAt).toLocaleString("vi-VN")
  }, [notification])

  return {
    timeAgo,
    config,
    formattedFullTime,
  }
}
