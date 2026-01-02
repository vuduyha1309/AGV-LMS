"use client"

import { Input } from "@/app/components/ui/input"
import { Button } from "@/app/components/ui/button"

type FilterProps = {
  search: string
  setSearch: (val: string) => void
  status: string
  setStatus: (val: string) => void
}

export const TeacherCourseFilters = ({ search, setSearch, status, setStatus }: FilterProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
      {/* Search Input */}
      <div className="relative w-full sm:w-96">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground z-10">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </span>
        <Input
          placeholder="Tìm kiếm theo tiêu đề..."
          className="pl-9 rounded-full bg-background"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filter Buttons (Pills) */}
      <div className="flex gap-2 p-1 bg-muted/50 rounded-full border border-border">
        {[
          { label: "Tất cả", value: "ALL" },
          { label: "Đã xuất bản", value: "PUBLISHED" },
          { label: "Nháp", value: "DRAFT" },
        ].map((item) => {
          const isActive = (item.value === "ALL" && !status) || status === item.value
          return (
            <Button
              key={item.value}
              variant={isActive ? "default" : "ghost"}
              size="sm"
              onClick={() => setStatus(item.value === "ALL" ? "" : item.value)}
              className={`rounded-full h-8 text-xs font-medium transition-all ${
                !isActive &&
                "text-muted-foreground hover:bg-background hover:text-foreground hover:shadow-sm"
              }`}
            >
              {item.label}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
