"use client"

import { Badge } from "@/components/ui/badge"

interface LessonInfoProps {
  indexLabel: string
  title: string
  typeLabel?: string
  durationText?: string
}

export function LessonInfo({ indexLabel, title, typeLabel, durationText }: LessonInfoProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] opacity-80">
          {indexLabel}
        </span>
      </div>
      <h1 className="text-3xl font-black text-foreground tracking-tight leading-tight">{title}</h1>
      {(typeLabel || durationText) && (
        <Badge
          variant="secondary"
          className="mt-2 bg-secondary/50 backdrop-blur-md border-secondary-foreground/10 text-[10px] font-bold tracking-wider rounded-full px-3 py-1"
        >
          {typeLabel?.toUpperCase()} {typeLabel && durationText && "•"} {durationText}
        </Badge>
      )}
    </div>
  )
}
