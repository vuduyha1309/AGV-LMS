"use client"

import { ScheduleItem } from "@/app/(dashboard)/components/schedule/ScheduleItem"
import { EmptyState } from "@/components/shared/empty-state"
import { SCHEDULE_UI } from "@/lib/constants/schedule.constants"
import { Calendar } from "lucide-react"
import React from "react"

type SessionData = React.ComponentProps<typeof ScheduleItem> & { id: string }

interface DayScheduleCardProps {
  dayName: string
  date: string
  sessions: SessionData[]
}

export const DayScheduleCard: React.FC<DayScheduleCardProps> = ({ dayName, date, sessions }) => {
  return (
    <div className="bg-card rounded-[22px] border border-border/40 shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-foreground">
          <Calendar size={20} className="text-foreground/70" />
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold">{dayName}</span>
            <span className="text-[14px] font-normal text-muted-foreground">({date})</span>
          </div>
        </div>
      </div>

      <div className="space-y-0">
        {sessions.length > 0 ? (
          sessions.map((session) => <ScheduleItem key={session.id} {...session} />)
        ) : (
          <div className="py-8">
            <EmptyState variant="list" title={SCHEDULE_UI.CARD.NO_DATA} size="sm" />
          </div>
        )}
      </div>
    </div>
  )
}
