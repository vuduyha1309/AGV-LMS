"use client"

import { Badge } from "@/app/components/ui/badge"
import { Input } from "@/app/components/ui/input"
import { STUDENT_COURSE_FILTER_OPTIONS, STUDENT_COURSES_LABELS } from "@/lib/constants"
import { StudentCourseFilterStatus } from "@/lib/types/course.types"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"

interface StudentSearchFilterBarProps {
  search: string
  status: StudentCourseFilterStatus
  onSearchChange: (value: string) => void
  onStatusChange: (status: StudentCourseFilterStatus) => void
}

export function StudentSearchFilterBar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: StudentSearchFilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      {/* Search Input */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          value={search}
          placeholder={STUDENT_COURSES_LABELS.SEARCH_PLACEHOLDER}
          className="pl-9 h-10 bg-input/30 rounded-3xl"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Filter Badges */}
      <div className="flex items-center gap-2">
        {Object.entries(STUDENT_COURSE_FILTER_OPTIONS).map(([key, label]) => (
          <Badge
            key={key}
            variant="outline"
            className={cn(
              "h-8 cursor-pointer hover:bg-muted bg-input/30 transition-colors",
              status === key ? "text-foreground border-primary" : "text-muted-foreground"
            )}
            onClick={() => onStatusChange(key as StudentCourseFilterStatus)}
          >
            {label}
          </Badge>
        ))}
      </div>
    </div>
  )
}
