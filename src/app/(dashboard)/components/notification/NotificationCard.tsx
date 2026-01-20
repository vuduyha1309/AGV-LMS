"use client"

import { Card } from "@/app/components/ui/card"
import { NOTIFICATION_ICONS } from "@/lib/constants"
import {
  NOTIFICATION_COLOR_MAP,
  NOTIFICATION_PAGE_LABELS,
  NOTIFICATION_TYPE_CONFIG,
} from "@/lib/constants/notification.constants"
import { formatTimeAgo } from "@/lib/helpers/time-format"
import { NotificationData } from "@/lib/types/notification.types"
import { NotificationType } from "@prisma/client"
import { ArrowRight } from "lucide-react"
import { Route } from "next"
import Link from "next/link"

interface NotificationCardProps {
  notification: NotificationData
  linkPrefix: string
}

export function NotificationCard({ notification, linkPrefix }: NotificationCardProps) {
  const config = NOTIFICATION_TYPE_CONFIG[notification.type as NotificationType]
  const IconComponent = NOTIFICATION_ICONS[config.icon as keyof typeof NOTIFICATION_ICONS]
  const colorClass = NOTIFICATION_COLOR_MAP[config.color as keyof typeof NOTIFICATION_COLOR_MAP]

  const isUnread = !notification.isRead

  return (
    <Link href={`${linkPrefix}/${notification.id}` as Route}>
      <Card
        className={`flex flex-col rounded-2xl py-6 gap-6 transition-shadow hover:shadow-md cursor-pointer group ${
          isUnread ? "bg-info/5 border-info/20 ring-1 ring-info/10" : "bg-background"
        }`}
      >
        <div className="p-4 flex items-start gap-4">
          {/* Icon */}
          <div
            className={`mt-1 p-2 rounded-lg ${
              isUnread ? "bg-background shadow-sm border border-info/10" : "bg-muted"
            }`}
          >
            <IconComponent className={`h-5 w-5 ${colorClass}`} />
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <h4 className={`text-sm font-bold ${isUnread ? "text-info" : "text-foreground"}`}>
                {notification.title}
              </h4>
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                {formatTimeAgo(notification.createdAt)}
              </span>
            </div>
            <p
              className={`text-sm mt-1 line-clamp-2 ${
                isUnread ? "text-info/80" : "text-muted-foreground"
              }`}
            >
              {notification.message}
            </p>
            <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              {NOTIFICATION_PAGE_LABELS.VIEW_DETAILS}
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
