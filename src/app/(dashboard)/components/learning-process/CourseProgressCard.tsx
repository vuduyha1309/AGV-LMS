"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Progress } from "@/app/components/ui/progress"
import { formatDate } from "@/lib/helpers/format-date"
import { BookOpen } from "lucide-react"

interface Props {
  totalProgress: number
  completedLessons: number
  totalLessons: number
  enrollmentDate: Date | string
  lastActiveAt: Date | string
}

export const CourseProgressCard = ({
  totalProgress,
  completedLessons,
  totalLessons,
  enrollmentDate,
  lastActiveAt,
}: Props) => {
  return (
    <Card className="rounded-[22px] border-none shadow-sm bg-card">
      <CardHeader className="px-6 pt-6 pb-2">
        <CardTitle className="text-base font-semibold flex items-center gap-2 text-card-foreground">
          <BookOpen className="w-4 h-4" /> Tiến độ khóa học
        </CardTitle>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        {/* Progress Bar Section */}
        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground font-medium">Tiến độ tổng thể</span>
            <span className="font-bold text-foreground">{totalProgress}%</span>
          </div>
          <Progress value={totalProgress} className="h-2 bg-primary/20" />
        </div>

        {/* Details List */}
        <div className="space-y-4 pt-2">
          <div className="flex justify-between text-sm py-1">
            <span className="text-muted-foreground">Bài học đã hoàn thành:</span>
            <span className="font-medium text-foreground">
              {completedLessons}/{totalLessons}
            </span>
          </div>
          <div className="flex justify-between text-sm py-1">
            <span className="text-muted-foreground">Ngày tham gia:</span>
            <span className="font-medium text-foreground">{formatDate(enrollmentDate)}</span>
          </div>
          <div className="flex justify-between text-sm py-1">
            <span className="text-muted-foreground">Hoạt động gần nhất:</span>
            <span className="font-medium text-foreground">{formatDate(lastActiveAt)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
