"use client"

import { Card } from "@/components/ui/card"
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
        className={`rounded-2xl py-6 mb-4 transition-shadow hover:shadow-md cursor-pointer group ${
          isUnread ? "bg-info/5 border-info/20 ring-1 ring-info/10" : "bg-background shadow-sm"
        }`}
      >
        <div className="px-6 flex items-start gap-4">
          {/* Icon */}
          <div
            className={`mt-1 p-2 rounded-lg shrink-0 ${
              isUnread ? "bg-background shadow-sm border border-info/10" : "bg-muted"
            }`}
          >
            <IconComponent className={`h-5 w-5 ${colorClass}`} />
          </div>

          {/* Content & Meta */}
          <div className="flex-1 flex justify-between gap-4">
            {/* Title & Message */}
            <div className="min-w-0 flex-1">
              <h4
                className={`text-sm font-bold truncate ${
                  isUnread ? "text-info" : "text-foreground"
                }`}
              >
                {notification.title}
              </h4>
              <p
                className={`text-xs mt-1 line-clamp-1 ${
                  isUnread ? "text-info/80" : "text-muted-foreground"
                }`}
              >
                {notification.message}
              </p>
            </div>

            {/* Meta: Time & Action */}
            <div className="flex flex-col items-end shrink-0 gap-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none">
                {formatTimeAgo(notification.createdAt)}
              </span>
              <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity leading-none">
                {NOTIFICATION_PAGE_LABELS.VIEW_DETAILS}
                <ArrowRight className="h-3 w-3" />
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
