"use client"

import { Badge } from "@/app/components/ui/badge"
import { Input } from "@/app/components/ui/input"
import { COURSE_STATUS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { CourseStatus } from "@prisma/client"
import { Search } from "lucide-react"
import { useState } from "react"

interface SearchFilterBarProps {
  onSearchChange?: (value: string) => void
  onFilterChange?: (filter: CourseStatus) => void
}

export function SearchFilterBar({ onSearchChange, onFilterChange }: SearchFilterBarProps) {
  const [activeFilter, setActiveFilter] = useState<CourseStatus>(CourseStatus.ARCHIVED)
  const handleFilterClick = (filter: CourseStatus) => {
    setActiveFilter(filter)
    onFilterChange?.(filter)
  }

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      {/* Search Input */}
      <div className="relative flex-1 max-w-sm ">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Tìm kiếm theo tiêu đề, giảng viên..."
          className="pl-9 h-10 bg-input/30 rounded-3xl"
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </div>

      {/* Filter Badges */}
      <div className="flex items-center gap-2">
        {Object.entries(COURSE_STATUS).map(([key, label]) => (
          <Badge
            key={key}
            variant="outline"
            className={cn(
              "h-8 cursor-pointer hover:bg-muted bg-input/30 transition-colors",
              activeFilter === key ? "text-foreground" : "text-muted-foreground"
            )}
            onClick={() => handleFilterClick(key as CourseStatus)}
          >
            {label}
          </Badge>
        ))}
      </div>
    </div>
  )
}
