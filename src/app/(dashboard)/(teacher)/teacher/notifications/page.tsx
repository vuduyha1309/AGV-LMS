"use client"

import { NotificationList } from "@/app/(dashboard)/components/notification/NotificationList"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { Button } from "@/components/ui/button"
import { ROLE_ROUTES } from "@/lib/constants"
import { NOTIFICATION_PAGE_LABELS } from "@/lib/constants/notification.constants"
import { useNotifications } from "@/lib/hooks/notification"
import { Check } from "lucide-react"

export default function TeacherNotificationsPage() {
  const { notifications, isLoading, markAllAsRead, totalCount, totalPages, page, setPage } =
    useNotifications()

  if (isLoading) {
    return <DashboardLoading />
  }

  return (
    <div className="px-4 lg:px-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {NOTIFICATION_PAGE_LABELS.PAGE_TITLE}
          </h2>
          <p className="text-muted-foreground mt-1">{NOTIFICATION_PAGE_LABELS.PAGE_DESCRIPTION}</p>
        </div>
        <Button variant="outline" size="sm" onClick={markAllAsRead}>
          <Check className="h-4 w-4 mr-2" />
          {NOTIFICATION_PAGE_LABELS.MARK_ALL_READ}
        </Button>
      </div>

      {/* Notification List */}
      <NotificationList
        notifications={notifications}
        isLoading={isLoading}
        linkPrefix={ROLE_ROUTES.TEACHER_NOTIFICATIONS}
        page={page}
        totalCount={totalCount}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  )
}
