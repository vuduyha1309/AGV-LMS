"use client"

import { Card, CardContent } from "@/app/components/ui/card"
import { BookOpen, Clock, CheckCircle, FileText } from "lucide-react"

interface StudentStatsCardsProps {
  stats: {
    totalCourses: number
    coursesGrowth: number
    totalHours: number
    hoursGrowthPercent: number
    totalCompletedLessons: number
    lessonsGrowth: number
    totalPending: number
    dueTomorrowCount: number
  }
}

export const StudentStatsCards = ({ stats }: StudentStatsCardsProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="rounded-xl shadow-sm border border-border bg-card text-card-foreground">
        <CardContent className="p-6 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Khóa học
            </p>
            <div className="p-2 bg-primary/10 rounded-lg">
              <BookOpen className="h-4 w-4 text-primary" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-card-foreground">{stats.totalCourses}</div>
            <p className="text-[11px] text-muted-foreground mt-1">
              <span className="text-completed font-bold">+{stats.coursesGrowth}</span> so với tháng
              trước
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm border border-border bg-card text-card-foreground">
        <CardContent className="p-6 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Tổng giờ học
            </p>
            <div className="p-2 bg-chart-2/10 rounded-lg">
              <Clock className="h-4 w-4 text-chart-6" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-card-foreground">{stats.totalHours}h</div>
            <p className="text-[11px] text-muted-foreground mt-1">
              <span className="text-completed font-bold">+{stats.hoursGrowthPercent}%</span> tuần
              này
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm border border-border bg-card text-card-foreground">
        <CardContent className="p-6 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Đã hoàn thành
            </p>
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <CheckCircle className="h-4 w-4 text-completed" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-card-foreground">
              {stats.totalCompletedLessons}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">
              <span className="text-completed font-bold">+{stats.lessonsGrowth}</span> bài học (tuần
              này)
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm border border-border bg-card text-card-foreground">
        <CardContent className="p-6 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Bài tập
            </p>
            <div className="p-2 bg-destructive/10 rounded-lg">
              <FileText className="h-4 w-4 text-destructive" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-card-foreground">{stats.totalPending}</div>
            <p className="text-[11px] text-muted-foreground mt-1">
              <span className="text-destructive font-bold">{stats.dueTomorrowCount}</span> sắp hết
              hạn
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
