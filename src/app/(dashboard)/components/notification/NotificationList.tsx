"use client"

import { NotificationCard } from "@/app/(dashboard)/components/notification/NotificationCard"
import { EmptyState } from "@/components/shared/empty-state"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { Pagination } from "@/components/ui/pagination"
import { ARRAY_LENGTH } from "@/lib/constants"
import { NOTIFICATION_PAGE_LABELS } from "@/lib/constants/notification.constants"
import { PAGINATION_CONSTANTS } from "@/lib/constants/pagination.constants"
import { NotificationData } from "@/lib/types/notification.types"

interface NotificationListProps {
  notifications: NotificationData[]
  isLoading: boolean
  linkPrefix: string
  // Pagination
  page?: number
  totalCount?: number
  totalPages?: number
  onPageChange?: (page: number) => void
}

export function NotificationList({
  notifications,
  isLoading,
  linkPrefix,
  page = PAGINATION_CONSTANTS.DEFAULT_SIBLING_COUNT,
  totalCount = 0,
  totalPages = 0,
  onPageChange,
}: NotificationListProps) {
  if (isLoading) {
    return <DashboardLoading />
  }

  if (notifications.length === ARRAY_LENGTH.EMPTY) {
    return <EmptyState variant="notification" title={NOTIFICATION_PAGE_LABELS.EMPTY} />
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            linkPrefix={linkPrefix}
          />
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-4 py-4 border-t">
          <div className="text-sm text-muted-foreground order-2 sm:order-1">
            {NOTIFICATION_PAGE_LABELS.PAGINATION_INFO(page, totalPages, totalCount)}
          </div>
          <div className="order-1 sm:order-2">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={(p) => onPageChange?.(p)}
            />
          </div>
        </div>
      )}
    </div>
  )
}
