"use client"

import { NotificationDetailCard } from "@/app/(dashboard)/components/notification/NotificationDetailCard"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { NOTIFICATION_PAGE_LABELS } from "@/lib/constants/notification.constants"
import { useBreadcrumbLabel } from "@/lib/hooks/common"
import { useNotificationDetail } from "@/lib/hooks/notification"
import { use } from "react"

interface NotificationDetailPageProps {
  params: Promise<{
    notificationId: string
  }>
}

export default function TeacherNotificationDetailPage({ params }: NotificationDetailPageProps) {
  const { notificationId } = use(params)
  const { notification, isLoading } = useNotificationDetail(notificationId)

  useBreadcrumbLabel(notificationId, notification?.title)

  return (
    <div className="flex flex-col gap-4 md:gap-6 px-0">
      <div className="px-4 lg:px-6 space-y-3">
        <PageHeader title={NOTIFICATION_PAGE_LABELS.DETAIL.TITLE} showBackButton />
        <NotificationDetailCard notification={notification} isLoading={isLoading} />
      </div>
    </div>
  )
}
