"use client"

import { Button } from "@/app/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Skeleton } from "@/app/components/ui/skeleton"
import { NOTIFICATION_ICONS } from "@/lib/constants"
import {
  NOTIFICATION_COLOR_MAP,
  NOTIFICATION_PAGE_LABELS,
  NOTIFICATION_TYPE_CONFIG,
} from "@/lib/constants/notification.constants"
import { formatTimeAgo } from "@/lib/helpers/time-format"
import { NotificationDetailData } from "@/lib/types/notification.types"
import { NotificationType } from "@prisma/client"
import { ExternalLink } from "lucide-react"
import { Route } from "next"
import Link from "next/link"

interface NotificationDetailCardProps {
  notification: NotificationDetailData | null
  isLoading: boolean
  backLink: string
}

function NotificationDetailSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-4 w-32" />
      <Card className="rounded-xl">
        <CardHeader className="space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-lg" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardContent>
      </Card>
    </div>
  )
}

interface DetailRowProps {
  label: string
  value: React.ReactNode
}

function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="flex items-start gap-4 py-3 border-b last:border-b-0">
      <span className="text-sm font-medium text-muted-foreground w-32 shrink-0">{label}</span>
      <span className="text-sm text-foreground">{value}</span>
    </div>
  )
}

export function NotificationDetailCard({
  notification,
  isLoading,
  backLink,
}: NotificationDetailCardProps) {
  if (isLoading) {
    return <NotificationDetailSkeleton />
  }

  if (!notification) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        {NOTIFICATION_PAGE_LABELS.EMPTY}
      </div>
    )
  }

  const config = NOTIFICATION_TYPE_CONFIG[notification.type as NotificationType]
  const IconComponent = NOTIFICATION_ICONS[config.icon as keyof typeof NOTIFICATION_ICONS]
  const colorClass = NOTIFICATION_COLOR_MAP[config.color as keyof typeof NOTIFICATION_COLOR_MAP]

  return (
    <div className="space-y-6">
      <Link
        href={backLink as Route}
        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        {NOTIFICATION_PAGE_LABELS.BACK}
      </Link>

      <Card className="flex flex-col rounded-xl border py-6 gap-6">
        {/* Header */}
        <CardHeader className="border-b px-6 ">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-muted">
              <IconComponent className={`h-6 w-6 ${colorClass}`} />
            </div>
            <div className="flex-1">
              <CardTitle className="text-xl">{notification.title}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {formatTimeAgo(notification.createdAt)}
              </p>
            </div>
            <div
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                notification.isRead ? "bg-muted text-muted-foreground" : "bg-info/10 text-info"
              }`}
            >
              {notification.isRead
                ? NOTIFICATION_PAGE_LABELS.DETAIL.STATUS_READ
                : NOTIFICATION_PAGE_LABELS.DETAIL.STATUS_UNREAD}
            </div>
          </div>
        </CardHeader>

        {/* Content */}
        <CardContent className="pb-0">
          <div className="space-y-0 divide-y">
            <DetailRow
              label={NOTIFICATION_PAGE_LABELS.DETAIL.MESSAGE}
              value={notification.message}
            />

            {notification.course && (
              <DetailRow
                label={NOTIFICATION_PAGE_LABELS.DETAIL.COURSE}
                value={notification.course.title}
              />
            )}

            {notification.sender && (
              <DetailRow
                label={NOTIFICATION_PAGE_LABELS.DETAIL.SENDER}
                value={notification.sender.name || "Unknown"}
              />
            )}

            <DetailRow
              label={NOTIFICATION_PAGE_LABELS.DETAIL.TIME}
              value={new Date(notification.createdAt).toLocaleString("vi-VN")}
            />
          </div>
        </CardContent>

        {/* Link Button */}
        {notification.linkUrl && (
          <CardFooter className="border-t py-6 pb-0">
            <Button asChild>
              <Link href={notification.linkUrl as Route}>
                <ExternalLink className="h-4 w-4 mr-2" />
                {NOTIFICATION_PAGE_LABELS.DETAIL.VIEW_LINK}
              </Link>
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}
