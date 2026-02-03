"use client"

import { useTimeAgo } from "@/lib/hooks/common"

export const ProgressBar = ({ progress }: { progress: number }) => {
  return (
    <div className="flex flex-col gap-1 w-[120px]">
      <span className="text-xs font-bold text-foreground">{progress}%</span>
      <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export const TimeAgoBadge = ({ date }: { date: Date | string | null }) => {
  const timeAgo = useTimeAgo(date)

  return <span className="text-sm text-muted-foreground font-medium">{timeAgo}</span>
}
