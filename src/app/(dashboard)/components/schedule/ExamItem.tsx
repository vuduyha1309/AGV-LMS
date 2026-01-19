import { Badge } from "@/app/components/ui/badge"
import { Calendar, Clock, MapPin, Timer } from "lucide-react"
import React from "react"

interface ExamItemProps {
  title: string
  date: string
  time: string
  location: string
  duration: string // Ví dụ: "120 phút"
  type: "MIDTERM" | "FINAL"
}

export const ExamItem: React.FC<ExamItemProps> = ({
  title,
  date,
  time,
  location,
  duration,
  type,
}) => {
  // Config màu Badge cho Lịch thi
  const getBadgeStyle = (type: string) => {
    switch (type) {
      case "MIDTERM": // Giữa kỳ: Màu vàng/cam
        return "bg-yellow-50 text-yellow-700 hover:bg-yellow-100 border-transparent"
      case "FINAL": // Cuối kỳ: Màu đỏ
        return "bg-red-50 text-red-700 hover:bg-red-100 border-transparent"
      default:
        return "secondary"
    }
  }

  const typeNames = {
    MIDTERM: "Giữa kỳ",
    FINAL: "Cuối kỳ",
  }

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
          variant="outline"
          className={`rounded-[30px] px-3 py-0.5 text-[11px] font-medium h-[24px] pointer-events-none shadow-none ${getBadgeStyle(
            type
          )}`}
        >
          {typeNames[type]}
        </Badge>
      </div>
    </div>
  )
}
