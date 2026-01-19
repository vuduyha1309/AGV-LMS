"use client"

import { NotificationCard } from "@/app/(dashboard)/components/notification/NotificationCard"
import { DashboardLoading } from "@/app/components/shared/loading/DashboardLoading"
import { ARRAY_LENGTH } from "@/lib/constants"
import { NOTIFICATION_PAGE_LABELS } from "@/lib/constants/notification.constants"
import { NotificationData } from "@/lib/types/notification.types"

interface NotificationListProps {
  notifications: NotificationData[]
  isLoading: boolean
  linkPrefix: string
}

export function NotificationList({ notifications, isLoading, linkPrefix }: NotificationListProps) {
  if (isLoading) {
    return <DashboardLoading />
  }

  if (notifications.length === ARRAY_LENGTH.EMPTY) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        {NOTIFICATION_PAGE_LABELS.EMPTY}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
          linkPrefix={linkPrefix}
        />
      ))}
    </div>
  )
}
