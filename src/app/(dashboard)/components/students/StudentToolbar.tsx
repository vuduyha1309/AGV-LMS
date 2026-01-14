"use client"

import { Search } from "lucide-react"
import { Input } from "@/app/components/ui/input"

interface StudentToolbarProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  currentTab: "MINE" | "ALL"
  onTabChange: (tab: "MINE" | "ALL") => void
  action?: React.ReactNode
}

export const StudentToolbar = ({
  searchTerm,
  onSearchChange,
  currentTab,
  onTabChange,
  action,
}: StudentToolbarProps) => {
  return (
    <div className="flex flex-col gap-6">
      {/* Tabs Switcher */}
      <div className="inline-flex h-10 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground w-fit">
        <button
          onClick={() => onTabChange("MINE")}
          className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
            currentTab === "MINE" ? "bg-background text-foreground shadow-sm" : ""
          }`}
        >
          Học viên của tôi
        </button>
        <button
          onClick={() => onTabChange("ALL")}
          className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
            currentTab === "ALL" ? "bg-background text-foreground shadow-sm" : ""
          }`}
        >
          Tất cả hệ thống
        </button>
      </div>

      {/* Search & Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-[320px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Lọc sinh viên..."
            className="pl-10 h-11 rounded-full bg-muted border-transparent focus-visible:bg-background focus-visible:border-primary text-sm transition-all"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        {action && <div>{action}</div>}
      </div>
    </div>
  )
}
