"use client"

import { Card } from "@/app/components/ui/card"
import { BookOpen, Users, Star, TrendingUp, LucideIcon } from "lucide-react"

interface StatsCardsProps {
  stats: {
    totalCourses: number
    coursesGrowth: number
    totalStudents: number
    studentsGrowth: number
    currentPending: number
    pendingGrowth: number
    currentAvg: number
    scoreGrowth: number
  }
}

export const StatsCards = ({ stats }: StatsCardsProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {/* 1. TỔNG SỐ KHÓA HỌC */}
      <StatItem
        label="Tổng số khóa học"
        value={stats.totalCourses}
        growth={stats.coursesGrowth}
        growthLabel="từ tháng trước"
        icon={BookOpen}
        iconColor="text-[var(--chart-1)]"
        growthClass="text-primary"
      />

      {/* 2. TỔNG SỐ SINH VIÊN */}
      <StatItem
        label="Tổng số sinh viên"
        value={stats.totalStudents}
        growth={stats.studentsGrowth}
        growthLabel="người tham gia mới"
        icon={Users}
        iconColor="text-[var(--chart-6)]"
        growthClass="text-primary"
      />

      {/* 3. CHẤM BÀI ĐANG CHỜ */}
      <StatItem
        label="Chấm bài đang chờ"
        value={stats.currentPending}
        growth={stats.pendingGrowth}
        growthLabel="bài tập"
        icon={Star}
        iconColor="text-[var(--chart-7)]"
        growthClass="text-destructive"
      />

      {/* 4. ĐIỂM TRUNG BÌNH */}
      <StatItem
        label="Điểm trung bình"
        value={`${stats.currentAvg}%`}
        growth={stats.scoreGrowth}
        growthLabel="hiệu suất"
        icon={TrendingUp}
        iconColor="text-[var(--chart-8)]"
        growthClass={stats.scoreGrowth >= 0 ? "text-primary" : "text-destructive"}
        isPercent
      />
    </div>
  )
}

// --- Component con: StatItem ---
interface StatItemProps {
  label: string
  value: string | number
  growth: number
  growthLabel: string
  icon: LucideIcon
  iconColor: string
  growthClass: string
  isPercent?: boolean
}

function StatItem({
  label,
  value,
  growth,
  growthLabel,
  icon: Icon,
  iconColor,
  growthClass,
  isPercent = false,
}: StatItemProps) {
  return (
    // CARD: Bo góc 22px, Padding 24px (p-6)
    <Card className="rounded-[22px] p-6 border-none shadow-sm flex flex-col justify-between h-full bg-card">
      {/* Header: Label + Icon Box */}
      <div className="flex items-start justify-between mb-4">
        {/* Label: Size 14px (text-sm), Font Medium 500 */}
        <span className="text-sm font-medium text-muted-foreground leading-tight mt-1">
          {label}
        </span>

        {/* ICON BOX: 32px (h-8 w-8), Bo góc 14px, Border 0.8px */}
        <div className="flex h-8 w-8 min-w-8 items-center justify-center rounded-[14px] border-[0.8px] border-border bg-muted/20">
          <Icon className={`h-4 w-4 ${iconColor}`} />
        </div>
      </div>

      {/* Content */}
      <div>
        {/* Value: Size 30px (text-3xl), Font Bold 700 */}
        <div className="text-3xl font-bold tracking-tight text-foreground mb-1">
          {typeof value === "number" ? value.toLocaleString() : value}
        </div>

        {/* Growth Text: Size 12px (text-xs), Font Medium */}
        <p className={`text-xs font-medium flex items-center gap-1 ${growthClass}`}>
          {growth > 0 ? "+" : ""}
          {growth}
          {isPercent ? "%" : ""}
          <span className="text-muted-foreground font-normal ml-0.5">{growthLabel}</span>
        </p>
      </div>
    </Card>
  )
}
