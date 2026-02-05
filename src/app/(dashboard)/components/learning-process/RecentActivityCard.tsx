"use client"

import { EmptyState } from "@/components/shared/empty-state"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/helpers/format-date"
import { BookOpen, Calendar, Trophy } from "lucide-react"

export interface ActivityItem {
  id: string
  type: "LESSON" | "ASSIGNMENT" | "ENROLLMENT"
  title: string
  date: Date | string
  description?: string
}

export const RecentActivityCard = ({ activities }: { activities: ActivityItem[] }) => {
  return (
    <Card className="rounded-[22px] border-none shadow-sm bg-card">
      <CardHeader className="px-6 pt-6 pb-2">
        <CardTitle className="text-lg font-bold text-card-foreground">Hoạt động gần đây</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {activities.length === 0 && (
          <EmptyState variant="list" title="Chưa có hoạt động nào." size="sm" />
        )}

        {activities.map((item) => (
          <div key={item.id} className="flex gap-4 items-start">
            <div
              className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${
                item.type === "LESSON"
                  ? "bg-primary/10 text-primary"
                  : item.type === "ASSIGNMENT"
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-primary/10 text-primary"
              }`}
            >
              {item.type === "LESSON" && <BookOpen className="w-5 h-5" />}
              {item.type === "ASSIGNMENT" && <Trophy className="w-5 h-5" />}
              {item.type === "ENROLLMENT" && <Calendar className="w-5 h-5" />}
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground leading-none pt-1">
                {item.title}
              </p>
              {item.description && (
                <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
              )}
              <p className="text-xs text-muted-foreground font-medium pt-1">
                {formatDate(item.date)}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
