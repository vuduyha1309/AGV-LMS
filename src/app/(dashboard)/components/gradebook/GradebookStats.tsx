"use client"

import { Card, CardContent } from "@/app/components/ui/card"
import { GRADEBOOK_ICONS, GRADEBOOK_STATS } from "@/lib/constants"
import { GradebookStats as StatsType } from "@/lib/types/course.types"

interface GradebookStatsProps {
  stats: StatsType
}

export function GradebookStats({ stats }: GradebookStatsProps) {
  const avgScoreFormatted = stats.avgScore !== null ? `${stats.avgScore.toFixed(1)}%` : "0%"

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {/* Total Assignments */}
      <Card className="flex flex-col gap-6 py-6">
        <CardContent className="p-0 px-6 pt-6">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              {GRADEBOOK_STATS.TOTAL_ASSIGNMENTS.label}
            </p>
            <p className="text-2xl font-black text-foreground">{stats.totalAssignments}</p>
          </div>
        </CardContent>
      </Card>

      {/* Total Submissions */}
      <Card className="flex flex-col gap-6 py-6">
        <CardContent className="p-0 px-6 pt-6">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              {GRADEBOOK_STATS.TOTAL_SUBMISSIONS.label}
            </p>
            <p className="text-2xl font-black text-foreground">{stats.totalSubmissions}</p>
          </div>
        </CardContent>
      </Card>

      {/* Pending Review */}
      <Card className="flex flex-col gap-6 py-6">
        <CardContent className="p-0 px-6 pt-6">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              {GRADEBOOK_STATS.PENDING_REVIEW.label}
            </p>
            <p className="text-2xl font-black text-destructive">{stats.pendingReview}</p>
          </div>
        </CardContent>
      </Card>

      {/* Average Score */}
      <Card className="flex flex-col gap-6 py-6 bg-completed/5 border-completed/10">
        <CardContent className="p-0 px-6 pt-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                {GRADEBOOK_STATS.AVG_SCORE.label}
              </p>
              <p className="text-2xl font-black text-completed">{avgScoreFormatted}</p>
            </div>
            <GRADEBOOK_ICONS.TRENDING className="h-8 w-8 text-completed" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
