import { Badge } from "@/app/components/ui/badge"
import { EXAM_CONFIG, type ExamType } from "@/lib/constants/schedule.constants"
import { Calendar, Clock, MapPin, Timer } from "lucide-react"
import React from "react"

interface ExamItemProps {
  title: string
  date: string
  time: string
  location: string
  duration: string
  type: ExamType
}

export const ExamItem: React.FC<ExamItemProps> = ({
  title,
  date,
  time,
  location,
  duration,
  type,
}) => {
  const config = EXAM_CONFIG[type] || EXAM_CONFIG.MIDTERM

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 mb-3 border-[0.8px] border-border/60 rounded-[14px] hover:border-primary/50 transition-all bg-card/50">
      {/* Left Content */}
      <div className="flex-1 space-y-2">
        {/* Title */}
        <h4 className="text-[15px] font-semibold text-foreground">{title}</h4>

        {/* Info Row: Date - Time - Location - Duration */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted-foreground">
          <div className="flex items-center">
            <Calendar size={14} className="mr-1.5" />
            {date}
          </div>
          <div className="flex items-center">
            <Clock size={14} className="mr-1.5" />
            {time}
          </div>
          <div className="flex items-center">
            <MapPin size={14} className="mr-1.5" />
            {location}
          </div>
          <div className="flex items-center">
            <Timer size={14} className="mr-1.5" />
            {duration}
          </div>
        </div>
      </div>

      {/* Right Content: Badge */}
      <div className="mt-3 md:mt-0 pl-0 md:pl-4">
        <Badge
          variant={config.variant}
          className={`rounded-[30px] px-3 py-0.5 text-[11px] font-medium h-[24px] pointer-events-none shadow-none ${config.className}`}
        >
          {config.label}
        </Badge>
      </div>
    </div>
  )
}
