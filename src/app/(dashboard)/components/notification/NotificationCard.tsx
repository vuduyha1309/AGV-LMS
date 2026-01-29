"use client"

import { Card } from "@/components/ui/card"
import { NOTIFICATION_PAGE_LABELS } from "@/lib/constants/notification.constants"
import { useNotification } from "@/lib/hooks/notification/useNotification"
import { NotificationData } from "@/lib/types/notification.types"
import { ArrowRight } from "lucide-react"
import { Route } from "next"
import Link from "next/link"

interface NotificationCardProps {
  notification: NotificationData
  linkPrefix: string
}

export function NotificationCard({ notification, linkPrefix }: NotificationCardProps) {
  const { timeAgo, config } = useNotification({ notification })
  if (!config) return null

  const { IconComponent, colorClass } = config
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
                {timeAgo}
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
