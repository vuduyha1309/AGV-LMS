"use client"

import { Card, CardContent } from "@/app/components/ui/card"
import { BookOpen, Clock, CheckCircle, FileWarning } from "lucide-react"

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
      {/* Card chung style: p-5 thay vì p-6, rounded-xl */}
      <Card className="rounded-xl shadow-sm border-none bg-white">
        <CardContent className="p-5 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Khóa học
            </p>
            <div className="p-1.5 bg-blue-50 rounded-md">
              <BookOpen className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-800">{stats.totalCourses}</div>
            <p className="text-[11px] text-muted-foreground mt-1">
              <span className="text-emerald-600 font-bold">+{stats.coursesGrowth}</span> so với
              tháng trước
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm border-none bg-white">
        <CardContent className="p-5 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Tổng giờ học
            </p>
            <div className="p-1.5 bg-purple-50 rounded-md">
              <Clock className="h-4 w-4 text-purple-600" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-800">{stats.totalHours}h</div>
            <p className="text-[11px] text-muted-foreground mt-1">
              <span className="text-emerald-600 font-bold">+{stats.hoursGrowthPercent}%</span> tuần
              này
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm border-none bg-white">
        <CardContent className="p-5 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Đã hoàn thành
            </p>
            <div className="p-1.5 bg-emerald-50 rounded-md">
              <CheckCircle className="h-4 w-4 text-emerald-600" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-800">{stats.totalCompletedLessons}</div>
            <p className="text-[11px] text-muted-foreground mt-1">
              <span className="text-emerald-600 font-bold">+{stats.lessonsGrowth}</span> bài học
              (tuần này)
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm border-none bg-white">
        <CardContent className="p-5 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Bài tập
            </p>
            <div className="p-1.5 bg-rose-50 rounded-md">
              <FileWarning className="h-4 w-4 text-rose-600" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-800">{stats.totalPending}</div>
            <p className="text-[11px] text-muted-foreground mt-1">
              <span className="text-rose-600 font-bold">{stats.dueTomorrowCount}</span> sắp hết hạn
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
