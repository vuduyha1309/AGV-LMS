"use client"

import { DerivedEnrollmentStatus } from "@/app/(dashboard)/data/schema"
import { Badge } from "@/app/components/ui/badge"
import { Input } from "@/app/components/ui/input"
import { COURSE_STUDENTS_LABELS, ENROLLMENT_STATUS } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"

interface CourseStudentsToolbarProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  activeFilter: DerivedEnrollmentStatus
  onFilterChange: (filter: DerivedEnrollmentStatus) => void
}

export function CourseStudentsToolbar({
  searchTerm,
  onSearchChange,
  activeFilter,
  onFilterChange,
}: CourseStudentsToolbarProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Search */}
      <div className="relative w-full max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={COURSE_STUDENTS_LABELS.SEARCH_PLACEHOLDER}
          className="pl-10 h-9 bg-input/30 rounded-3xl"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {Object.values(ENROLLMENT_STATUS).map((filter) => (
          <Badge
            key={filter.value}
            variant={activeFilter === filter.value ? "secondary" : "outline"}
            className={cn(
              "bg-input/30 cursor-pointer hover:bg-input",
              activeFilter === filter.value && "bg-secondary"
            )}
            onClick={() => onFilterChange(filter.value as DerivedEnrollmentStatus)}
          >
            {filter.label}
          </Badge>
        ))}
      </div>
    </div>
  )
}
