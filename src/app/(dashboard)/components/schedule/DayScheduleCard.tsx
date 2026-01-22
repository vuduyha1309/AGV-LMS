import { ReportDialog } from "@/app/(dashboard)/components/schedule/ReportDialog"
import { ScheduleItem } from "@/app/(dashboard)/components/schedule/ScheduleItem"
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
  const reportDate = new Date()

  try {
    const separator = date.includes("/") ? "/" : "-"
    const parts = date.split(separator)

    if (parts.length >= 2) {
      const day = parseInt(parts[0], 10)
      const month = parseInt(parts[1], 10)
      const year = parts.length === 3 ? parseInt(parts[2], 10) : new Date().getFullYear()

      if (!isNaN(day) && !isNaN(month)) {
        reportDate.setFullYear(year)
        reportDate.setMonth(month - 1)
        reportDate.setDate(day)
        reportDate.setHours(12, 0, 0, 0)
      }
    }
  } catch (e) {
    console.error("Lỗi parse ngày:", e)
  }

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

        <ReportDialog date={reportDate} />
      </div>

      <div className="space-y-0">
        {sessions.length > 0 ? (
          sessions.map((session) => <ScheduleItem key={session.id} {...session} />)
        ) : (
          <div className="py-6 text-center border-[0.8px] border-dashed border-border/60 rounded-[14px] bg-muted/5">
            <p className="text-sm text-muted-foreground">{SCHEDULE_UI.CARD.NO_DATA}</p>
          </div>
        )}
      </div>
    </div>
  )
}
