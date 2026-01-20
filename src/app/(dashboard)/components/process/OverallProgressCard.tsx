"use client"

import { Card, CardContent } from "@/app/components/ui/card"
import { STUDENT_PROGRESS_UI } from "@/lib/constants/student-progress.constants"

interface Props {
  percentage: number
}

export const OverallProgressCard = ({ percentage }: Props) => {
  const { OVERALL } = STUDENT_PROGRESS_UI

  return (
    <Card className="bg-gradient-to-br from-primary to-info text-primary-foreground border-none shadow-sm h-full relative overflow-hidden rounded-[22px]">
      {/* Decorative circle */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-12 -mt-12 pointer-events-none blur-2xl" />

      <CardContent className="p-6 flex flex-col justify-center h-full relative z-10 gap-3">
        {/* Title */}
        <h3 className="text-base font-medium opacity-90 tracking-wide">{OVERALL.TITLE}</h3>

        <div className="flex items-baseline">
          <span className="text-4xl font-bold tracking-tight">{percentage}%</span>
        </div>

        {/* Message */}
        <p className="text-sm font-medium opacity-80">
          {percentage > 0 ? OVERALL.ENCOURAGEMENT.HIGH : OVERALL.ENCOURAGEMENT.LOW}
        </p>
      </CardContent>
    </Card>
  )
}
