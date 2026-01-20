"use client"

import { NotificationList } from "@/app/(dashboard)/components/notification/NotificationList"
import { DashboardLoading } from "@/app/components/shared/loading/DashboardLoading"
import { Button } from "@/app/components/ui/button"
import { useNotifications } from "@/app/hooks/notification"
import { ROLE_ROUTES } from "@/lib/constants"
import { NOTIFICATION_PAGE_LABELS } from "@/lib/constants/notification.constants"
import { Check } from "lucide-react"

export default function TeacherNotificationsPage() {
  const { notifications, isLoading, markAllAsRead } = useNotifications()

  if (isLoading) {
    return <DashboardLoading />
  }

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-0">
      <div className="px-4 lg:px-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {NOTIFICATION_PAGE_LABELS.PAGE_TITLE}
            </h2>
            <p className="text-muted-foreground mt-1">
              {NOTIFICATION_PAGE_LABELS.PAGE_DESCRIPTION}
            </p>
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
        />
      </div>
    </div>
  )
}
