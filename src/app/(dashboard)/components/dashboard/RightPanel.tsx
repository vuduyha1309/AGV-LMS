"use client"

import { ActivityHistoryModal } from "@/app/(dashboard)/components/dashboard/ActivityHistoryModal"
import { Card } from "@/components/ui/card"
import { RIGHT_PANEL_UI } from "@/lib/constants/dashboard.constants"
import { getActivityConfig } from "@/lib/helpers/activity-helper"
import { ActivityMetadata, RightPanelProps } from "@/lib/types/dashboard.types"
import { Activity, ArrowUpRight } from "lucide-react"
import { Route } from "next"
import Link from "next/link"
import * as React from "react"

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

export const RightPanel = ({ activities, quickCourses, role = "teacher" }: RightPanelProps) => {
  return (
    <div className="col-span-4 lg:col-span-3 space-y-6">
      <Card className="rounded-[22px] p-6 border-none shadow-sm bg-card h-fit">
        {/* Header */}
        <div className="flex flex-row items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            <h3 className="text-base font-semibold text-foreground">
              {RIGHT_PANEL_UI.ACTIVITY.TITLE}
            </h3>
          </div>

          <ActivityHistoryModal />
        </div>

        {/* Content List */}
        <div className="space-y-6">
          {activities.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              {RIGHT_PANEL_UI.ACTIVITY.EMPTY}
            </p>
          )}

          {activities.map((item, index) => {
            const { icon: Icon, color, label, desc } = getActivityConfig(item)

            const meta = item.metadata as unknown as ActivityMetadata
            const detailText = meta?.description || desc

            const timeString = new Date(item.createdAt).toLocaleString(
              "vi-VN",
              RIGHT_PANEL_UI.ACTIVITY.DATE_FORMAT_OPTIONS
            )

            return (
              <div key={item.id} className="flex gap-4 relative">
                {index !== activities.length - 1 && (
                  <div className="absolute left-[15px] top-8 bottom-[-24px] w-[1px] bg-border/60 border-l border-dashed" />
                )}

                <div
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${color} bg-background shadow-sm`}
                >
                  <Icon className="h-4 w-4" />
                </div>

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

      {/* QUICK ACCESS SECTION */}
      <div className="relative rounded-[22px] p-6 bg-[var(--quick-access-bg)] text-[var(--quick-access-fg)] shadow-lg overflow-hidden">
        <div className="absolute -top-2 -right-4 opacity-5 pointer-events-none">
          <StarIcon width={120} height={120} />
        </div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-lg">{RIGHT_PANEL_UI.QUICK_ACCESS.TITLE}</h3>
          </div>
          <p className="text-xs text-[var(--quick-access-muted)] mb-5 leading-relaxed max-w-[80%]">
            {RIGHT_PANEL_UI.QUICK_ACCESS.DESC}
          </p>

          <div className="space-y-2">
            {quickCourses.length === 0 && (
              <p className="text-xs text-[var(--quick-access-muted)]">
                {RIGHT_PANEL_UI.QUICK_ACCESS.EMPTY}
              </p>
            )}

            {quickCourses.map((course) => {
              const href =
                role === "teacher"
                  ? `/teacher/courses/${course.id}`
                  : `/student/courses/${course.id}`

              return (
                <Link
                  key={course.id}
                  href={href as Route}
                  className="flex items-center justify-between bg-[var(--quick-access-item-bg)] p-3 rounded-xl hover:bg-[var(--quick-access-item-hover)] transition-all border border-[var(--quick-access-item-border)]"
                >
                  <span className="text-sm font-medium line-clamp-1">{course.title}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
