import { Badge } from "@/app/components/ui/badge"
import { Clock, MapPin, User } from "lucide-react"
import React from "react"

interface ScheduleItemProps {
  startTime: string
  endTime: string
  title: string
  subTitle?: string
  location: string
  instructor: string
  type: "LECTURE" | "PRACTICE" | "EXAM"
}

export const ScheduleItem: React.FC<ScheduleItemProps> = ({
  startTime,
  endTime,
  title,
  subTitle,
  location,
  instructor,
  type,
}) => {
  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "PRACTICE":
        return "secondary"
      case "EXAM":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const typeNames = {
    LECTURE: "Bài giảng",
    PRACTICE: "Thực hành",
    EXAM: "Thi",
  }

  const badgeStyle =
    type === "LECTURE"
      ? "bg-blue-50 text-blue-600 hover:bg-blue-100 border-transparent"
      : type === "PRACTICE"
      ? "bg-green-50 text-green-600 hover:bg-green-100 border-transparent"
      : ""

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-3 mb-3 border-[0.8px] border-border/60 rounded-[14px] hover:border-primary/50 transition-all bg-card/50">
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 flex-1">
        {/* Time Box */}
        <div className="flex items-center text-sm text-foreground/80 font-medium min-w-[120px]">
          <Clock size={16} className="mr-2 text-muted-foreground" />
          {startTime} - {endTime}
        </div>

        {/* Details Box */}
        <div className="flex-1 space-y-1">
          <div className="flex flex-wrap items-baseline gap-2">
            <h4 className="text-[14px] font-semibold text-foreground leading-tight">{title}</h4>
            {subTitle && (
              <>
                <span className="hidden md:inline text-muted-foreground/40 font-light">|</span>
                <span className="text-[13px] text-muted-foreground font-medium truncate max-w-[200px] md:max-w-none">
                  {subTitle}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 text-[13px] text-muted-foreground">
            <div className="flex items-center">
              <MapPin size={12} className="mr-1" />
              {location}
            </div>
            <div className="hidden md:block w-[1px] h-3 bg-border"></div>
            <div className="flex items-center">
              <User size={12} className="mr-1" />
              {instructor}
            </div>
          </div>
        </div>
      </div>

      {/* Right Content: Badge */}
      <div className="mt-3 md:mt-0 pl-0 md:pl-4 flex items-center">
        <Badge
          variant={getBadgeVariant(type)}
          className={`rounded-[30px] px-3 py-0.5 text-[11px] font-medium h-[24px] pointer-events-none shadow-none ${badgeStyle}`}
        >
          {typeNames[type]}
        </Badge>
      </div>
    </div>
  )
}
