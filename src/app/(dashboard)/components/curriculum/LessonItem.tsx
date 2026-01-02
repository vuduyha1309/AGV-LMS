"use client"

import { cn } from "@/lib/utils"
import { LessonType } from "@prisma/client"
import { LESSON_TYPE_OPTIONS } from "src/lib/constants"

interface LessonItemProps {
  title: string
  type: LessonType
  duration: string
}

export function LessonItem({ title, type, duration }: LessonItemProps) {
  const config = LESSON_TYPE_OPTIONS[type]
  const Icon = config.icon

  return (
    <div className="flex items-center gap-3 md:gap-4 px-4 py-4 md:px-8 md:py-5 hover:bg-muted/30 group/lesson transition-all border-b border-border/40 last:border-0">
      <div className="flex items-center gap-4 md:gap-5 flex-1 min-w-0">
        {/* Icon Box */}
        <div
          className={cn(
            "h-10 w-10 md:h-11 md:w-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm border",
            config.icon
          )}
        >
          <Icon className="h-4 w-4 md:h-5 md:w-5" />
        </div>

        {/* Info */}
        <div className="min-w-0 flex flex-col gap-1">
          <p className="text-sm font-bold text-foreground truncate">{title}</p>
          <div className="flex items-center gap-2 md:gap-3">
            <span className="h-5 rounded-md border px-2 inline-flex items-center justify-center text-[9px] uppercase font-black text-muted-foreground border-border bg-background shadow-sm">
              {config.label}
            </span>
            <span className="text-[9px] md:text-[10px] text-muted-foreground/70 font-bold uppercase tracking-widest">
              {duration}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
