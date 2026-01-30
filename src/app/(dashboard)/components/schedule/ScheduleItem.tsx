import { Badge } from "@/components/ui/badge"
import { SCHEDULE_CONFIG, type ScheduleType } from "@/lib/constants/schedule.constants"
import { Clock, MapPin, User } from "lucide-react"
import Link from "next/link"
import React from "react"

interface ScheduleItemProps {
  startTime: string
  endTime: string
  title: string
  subTitle?: string
  location: string
  instructor: string
  type: ScheduleType
  courseId?: string
}

export const ScheduleItem: React.FC<ScheduleItemProps> = ({
  startTime,
  endTime,
  title,
  subTitle,
  location,
  instructor,
  type,
  courseId,
}) => {
  const config = SCHEDULE_CONFIG[type] || SCHEDULE_CONFIG.LECTURE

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
            {courseId ? (
              <Link
                href={`/student/courses/${courseId}`}
                className="text-[14px] font-semibold text-foreground leading-tight hover:text-primary hover:underline transition-colors"
              >
                {title}
              </Link>
            ) : (
              <h4 className="text-[14px] font-semibold text-foreground leading-tight">{title}</h4>
            )}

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
          variant={config.variant}
          className={`rounded-[30px] px-3 py-1 font-normal ${config.className}`}
        >
          {config.label}
        </Badge>
      </div>
    </div>
  )
}
