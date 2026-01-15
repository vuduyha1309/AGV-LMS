"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Skeleton } from "@/app/components/ui/skeleton"
import { Switch } from "@/app/components/ui/switch"
import { NotificationPreferences, useNotificationSettings } from "@/app/hooks/settings"
import { NOTIFICATION_ITEMS, SETTINGS_LABELS } from "@/lib/constants"
import { Bell } from "lucide-react"

interface NotificationItemProps {
  label: string
  description: string
  checked: boolean
  onToggle: () => void
}

function NotificationItem({ label, description, checked, onToggle }: NotificationItemProps) {
  return (
    <div className="flex items-center justify-between py-5 first:pt-0 last:pb-0">
      <div className="space-y-0.5">
        <label className="text-sm font-bold text-foreground">{label}</label>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
      <Switch checked={checked} onCheckedChange={onToggle} />
    </div>
  )
}

function NotificationItemSkeleton() {
  return (
    <div className="flex items-center justify-between py-5 first:pt-0 last:pb-0">
      <div className="space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-48" />
      </div>
      <Skeleton className="h-6 w-11 rounded-full" />
    </div>
  )
}

export function NotificationsTab() {
  const { preferences, isLoading, togglePreference } = useNotificationSettings()

  return (
    <Card className="flex flex-col rounded-2xl py-6 gap-6">
      {/* Header */}
      <CardHeader className="gap-2 px-6">
        <CardTitle className="text-base font-medium flex items-center gap-2">
          <Bell className="h-5 w-5 text-[hsl(var(--info))]" />
          {SETTINGS_LABELS.NOTIFICATIONS.TITLE}
        </CardTitle>
        <CardDescription>{SETTINGS_LABELS.NOTIFICATIONS.DESCRIPTION}</CardDescription>
      </CardHeader>

      {/* Content */}
      <CardContent className="px-6">
        <div className="space-y-1 divide-y">
          {isLoading ? (
            <>
              <NotificationItemSkeleton />
              <NotificationItemSkeleton />
              <NotificationItemSkeleton />
              <NotificationItemSkeleton />
            </>
          ) : (
            NOTIFICATION_ITEMS.map((item) => (
              <NotificationItem
                key={item.key}
                label={item.label}
                description={item.description}
                checked={preferences[item.key as keyof NotificationPreferences]}
                onToggle={() => togglePreference(item.key)}
              />
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
