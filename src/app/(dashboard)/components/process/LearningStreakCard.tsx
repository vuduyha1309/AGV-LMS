"use client"

import { Card, CardContent } from "@/app/components/ui/card"
import { STUDENT_PROGRESS_UI } from "@/lib/constants/student-progress.constants"
import { TrendingUp } from "lucide-react"

interface Props {
  streak: number
}

export const LearningStreakCard = ({ streak }: Props) => {
  const { STREAK } = STUDENT_PROGRESS_UI
  const hasStreak = streak > 0

  return (
    <Card className="border shadow-sm h-full bg-card rounded-[22px]">
      <CardContent className="p-6 flex flex-col justify-between h-full relative">
        <div className="flex justify-between items-start">
          <h3 className="text-base font-medium text-foreground opacity-90">{STREAK.TITLE}</h3>
          <TrendingUp className="w-5 h-5 text-completed" />
        </div>

        <div className="flex flex-col gap-1 mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">
              {streak} {STREAK.UNIT}
            </span>
          </div>

          <p className="text-xs text-muted-foreground">
            {hasStreak ? STREAK.MESSAGE.POSITIVE : STREAK.MESSAGE.NEUTRAL}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
