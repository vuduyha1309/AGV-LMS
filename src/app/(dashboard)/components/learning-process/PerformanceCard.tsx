"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getScoreColor } from "@/lib/helpers/score-color.helper"
import { cn } from "@/lib/utils"
import { Trophy } from "lucide-react"

interface Props {
  avgScore: number
  grade: string
}

export const PerformanceCard = ({ avgScore, grade }: Props) => {
  const colors = getScoreColor(avgScore, 100)

  return (
    <Card className="rounded-[22px] border-none shadow-sm bg-card">
      <CardHeader className="px-6 pt-6 pb-2">
        <CardTitle className="text-base font-semibold flex items-center gap-2 text-card-foreground">
          <Trophy className="w-4 h-4" /> Tổng quan hiệu suất
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex items-center justify-between py-1">
          <span className="text-sm text-muted-foreground">Điểm trung bình:</span>

          <span
            className={cn(
              "text-xs font-medium py-[2px] px-[8px] rounded-[30px]",
              colors.backgroundColor,
              colors.textColor
            )}
          >
            {avgScore}/100
          </span>
        </div>
        <div className="flex items-center justify-between py-3 border-t border-dashed border-border mt-4">
          <span className="text-sm text-muted-foreground">Xếp loại:</span>
          <Badge
            variant="secondary"
            className="px-3 py-1 font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 border-none"
          >
            {grade}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
