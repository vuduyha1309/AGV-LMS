"use client"

import { NotificationCard } from "@/app/(dashboard)/components/notification/NotificationCard"
import { Skeleton } from "@/app/components/ui/skeleton"
import { ARRAY_LENGTH } from "@/lib/constants"
import { NOTIFICATION_PAGE_LABELS } from "@/lib/constants/notification.constants"
import { NotificationData } from "@/lib/types/notification.types"

interface NotificationListProps {
  notifications: NotificationData[]
  isLoading: boolean
  linkPrefix: string
}

function NotificationCardSkeleton() {
  return (
    <div className="bg-background rounded-2xl border p-4 flex items-start gap-4">
      <Skeleton className="h-9 w-9 rounded-lg" />
      <div className="flex-1 space-y-2">
        <div className="flex justify-between">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  )
}

export function NotificationList({ notifications, isLoading, linkPrefix }: NotificationListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        <NotificationCardSkeleton />
        <NotificationCardSkeleton />
        <NotificationCardSkeleton />
      </div>
    )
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
