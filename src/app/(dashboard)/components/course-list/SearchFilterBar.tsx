"use client"

import { Badge } from "@/app/components/ui/badge"
import { Input } from "@/app/components/ui/input"
import { COURSE_FILTER_OPTIONS } from "@/lib/constants"
import { FilterStatus } from "@/lib/types/course.types"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"

interface SearchFilterBarProps {
  search: string
  status: FilterStatus
  onSearchChange: (value: string) => void
  onStatusChange: (status: FilterStatus) => void
}

export function SearchFilterBar({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: SearchFilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      {/* Search Input */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          value={search}
          placeholder="Tìm kiếm theo tiêu đề..."
          className="pl-9 h-10 bg-input/30 rounded-3xl"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Filter Badges */}
      <div className="flex items-center gap-2">
        {Object.entries(COURSE_FILTER_OPTIONS).map(([key, label]) => (
          <Badge
            key={key}
            variant="outline"
            className={cn(
              "h-8 cursor-pointer hover:bg-muted bg-input/30 transition-colors",
              status === key ? "text-foreground border-primary" : "text-muted-foreground"
            )}
            onClick={() => onStatusChange(key as FilterStatus)}
          >
            {label}
          </Badge>
        ))}
      </div>
    </div>
  )
}
