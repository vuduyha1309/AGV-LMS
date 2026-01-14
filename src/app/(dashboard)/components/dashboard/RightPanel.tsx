"use client"

import { Card } from "@/app/components/ui/card"
import { Activity, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { Route } from "next"
import * as React from "react"

import { getActivityConfig, ActivityLogItem } from "@/lib/helpers/activity-helper"
import { ActivityHistoryModal } from "@/app/(dashboard)/components/dashboard/ActivityHistoryModal"

interface QuickCourse {
  id: string
  title: string
  status: string
}

interface RightPanelProps {
  activities: ActivityLogItem[]
  quickCourses: QuickCourse[]
}

export const RightPanel = ({ activities, quickCourses }: RightPanelProps) => {
  return (
    <div className="col-span-4 lg:col-span-3 space-y-6">
      <Card className="rounded-[22px] p-6 border-none shadow-sm bg-card h-fit">
        {/* Header */}
        <div className="flex flex-row items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            <h3 className="text-base font-semibold text-foreground">Hoạt động gần đây</h3>
          </div>

          <ActivityHistoryModal />
        </div>

        {/* Content List */}
        <div className="space-y-6">
          {activities.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              Chưa có hoạt động nào được ghi nhận.
            </p>
          )}

          {activities.map((item, index) => {
            const { icon: Icon, color, label, desc } = getActivityConfig(item)

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const meta = item.metadata as any
            const detailText = meta?.description || desc

            const timeString = new Date(item.createdAt).toLocaleString("vi-VN", {
              hour: "2-digit",
              minute: "2-digit",
              day: "2-digit",
              month: "2-digit",
            })

            return (
              <div key={item.id} className="flex gap-4 relative">
                {/* Timeline Line */}
                {index !== activities.length - 1 && (
                  <div className="absolute left-[15px] top-8 bottom-[-24px] w-[1px] bg-border/60 border-l border-dashed" />
                )}

                {/* Icon Box */}
                <div
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${color} bg-background shadow-sm`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="space-y-1 pt-0.5">
                  <p className="text-sm font-medium leading-none text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">
                    {detailText} <span className="mx-1 text-border">•</span> {timeString}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      <div className="relative rounded-[22px] p-6 bg-[#0f172a] text-white shadow-lg overflow-hidden">
        <div className="absolute -top-2 -right-4 opacity-5 pointer-events-none">
          <StarIcon width={120} height={120} />
        </div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-lg">Truy cập nhanh</h3>
          </div>
          <p className="text-xs text-slate-400 mb-5 leading-relaxed max-w-[80%]">
            Chuyển ngay đến các khóa học đang hoạt động (Published) của bạn.
          </p>

          <div className="space-y-2">
            {quickCourses.length === 0 && (
              <p className="text-xs text-slate-500">Chưa có khóa học nào.</p>
            )}

            {quickCourses.map((course) => (
              <Link
                key={course.id}
                href={`/teacher/courses/${course.id}` as Route}
                className="flex items-center justify-between bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-all border border-white/5"
              >
                <span className="text-sm font-medium line-clamp-1">{course.title}</span>
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}
