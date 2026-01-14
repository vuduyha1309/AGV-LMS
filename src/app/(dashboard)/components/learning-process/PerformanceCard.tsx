"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Badge } from "@/app/components/ui/badge"
import { Trophy } from "lucide-react"

interface Props {
  avgScore: number
  grade: string
}

export const PerformanceCard = ({ avgScore, grade }: Props) => {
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

          <span className="text-xs font-medium text-primary bg-primary/10 py-[2px] px-[8px] rounded-[30px]">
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
