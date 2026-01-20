"use client"

import { NotificationDetailCard } from "@/app/(dashboard)/components/notification/NotificationDetailCard"
import { useNotificationDetail } from "@/app/hooks/notification"
import { ROLE_ROUTES } from "@/lib/constants"
import { use } from "react"

interface NotificationDetailPageProps {
  params: Promise<{
    notificationId: string
  }>
}

export default function TeacherNotificationDetailPage({ params }: NotificationDetailPageProps) {
  const { notificationId } = use(params)
  const { notification, isLoading } = useNotificationDetail(notificationId)

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-0">
      <div className="px-4 lg:px-6 space-y-6">
        <NotificationDetailCard
          notification={notification}
          isLoading={isLoading}
          backLink={ROLE_ROUTES.TEACHER_NOTIFICATIONS}
        />
      </div>
    </div>
  )
}
