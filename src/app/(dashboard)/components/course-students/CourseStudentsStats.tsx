"use client"

import { CourseStudentsStats as StatsType } from "@/app/(dashboard)/data/schema"
import { Card, CardContent } from "@/app/components/ui/card"
import { COURSE_STUDENTS_STATS } from "@/lib/constants"

interface CourseStudentsStatsProps {
  stats: StatsType
}

export function CourseStudentsStats({ stats }: CourseStudentsStatsProps) {
  const activeCount = stats.activeOnly + stats.inProgress
  const completedCount = stats.completed

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {/* Active Card */}
      <Card
        className={`${COURSE_STUDENTS_STATS.ACTIVE.bgClass} flex flex-col gap-6 py-6 border-primary/10`}
      >
        <CardContent className="p-0 px-6 pt-6">
          <div className="flex items-center gap-3">
            <div className={`p-2 ${COURSE_STUDENTS_STATS.ACTIVE.iconBgClass} rounded-lg`}>
              <COURSE_STUDENTS_STATS.ACTIVE.icon
                className={`h-5 w-5 ${COURSE_STUDENTS_STATS.ACTIVE.iconClass}`}
              />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">
                {activeCount} {COURSE_STUDENTS_STATS.ACTIVE.label}
              </p>
              <p className="text-xs text-muted-foreground">
                {COURSE_STUDENTS_STATS.ACTIVE.sublabel}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Completed Card */}
      <Card
        className={`${COURSE_STUDENTS_STATS.COMPLETED.bgClass} flex flex-col gap-6 py-6 border-chart-1/10`}
      >
        <CardContent className="p-0 px-6 pt-6">
          <div className="flex items-center gap-3">
            <div className={`p-2 ${COURSE_STUDENTS_STATS.COMPLETED.iconBgClass} rounded-lg`}>
              <COURSE_STUDENTS_STATS.COMPLETED.icon
                className={`h-5 w-5 ${COURSE_STUDENTS_STATS.COMPLETED.iconClass}`}
              />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">
                {completedCount} {COURSE_STUDENTS_STATS.COMPLETED.label}
              </p>
              <p className="text-xs text-muted-foreground">
                {COURSE_STUDENTS_STATS.COMPLETED.sublabel}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
