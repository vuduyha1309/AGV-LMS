import { Badge } from "@/components/ui/badge"
import { SCHEDULE_CONFIG, type ScheduleType } from "@/lib/constants/schedule.constants"
import { User } from "lucide-react"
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
  title,
  subTitle,
  instructor,
  type,
  courseId,
}) => {
  const config = SCHEDULE_CONFIG[type] || SCHEDULE_CONFIG.LECTURE

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-3 mb-3 border-[0.8px] border-border/60 rounded-[14px] hover:border-primary/50 transition-all bg-card/50">
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 flex-1">
        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {subTitle && (
              <>
                <span className="text-[13px] text-muted-foreground font-semibold truncate max-w-[150px] md:max-w-[250px]">
                  {subTitle}
                </span>
                <span className="text-muted-foreground/40 font-light">|</span>
              </>
            )}

            {courseId ? (
              <Link
                href={`/student/courses/${courseId}`}
                className="text-[14px] font-bold text-foreground leading-tight hover:text-primary hover:underline transition-colors truncate"
              >
                {title}
              </Link>
            ) : (
              <span className="text-[14px] font-bold text-foreground leading-tight truncate">
                {title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-[13px] text-muted-foreground">
            <div className="flex items-center">
              <User size={12} className="mr-1" />
              {instructor}
            </div>
          </div>
        </div>
      </div>

      {/* BADGE SECTION */}
      <div className="mt-3 md:mt-0 pl-0 md:pl-4 flex items-center">
        <Badge
          variant={config.variant}
          className={`rounded-[30px] px-3 py-1 font-normal border ${config.className}`}
        >
          {config.label}
        </Badge>
      </div>
    </div>
  )
}
