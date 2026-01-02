"use client"

import { cn } from "@/lib/utils"
import { LessonType } from "@prisma/client"
import { LESSON_TYPE_OPTIONS } from "src/lib/constants"

interface LessonTypeSelectorProps {
  value: LessonType
  onChange: (type: LessonType) => void
}

export function LessonTypeSelector({ value, onChange }: LessonTypeSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Object.entries(LESSON_TYPE_OPTIONS).map(([key, values]) => {
        const isActive = value === key

        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key as LessonType)}
            className={cn(
              "p-3 border rounded-lg flex flex-col items-center gap-2 transition-all duration-200",
              isActive
                ? "border-primary bg-primary/5 text-primary shadow-sm"
                : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:bg-muted/30"
            )}
          >
            <values.icon
              className={cn("w-7 h-7", isActive ? "text-primary" : "text-muted-foreground")}
            />
            <span className="text-sm font-bold">{values.label}</span>
          </button>
        )
      })}
    </div>
  )
}
